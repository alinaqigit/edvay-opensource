import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*', // lock this to your domain in prod
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Content-Type': 'application/json',
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function generateReferralCode(length = 8) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let result = ''

  for (let i = 0; i < length; i += 1) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }

  return result
}

Deno.serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ error: 'Method not allowed' }),
      { status: 405, headers: corsHeaders }
    )
  }

  try {
    let payload: { email?: unknown; name?: unknown; referredBy?: unknown }

    try {
      payload = await req.json()
    } catch {
      return new Response(
        JSON.stringify({ error: 'Invalid JSON body' }),
        { status: 400, headers: corsHeaders }
      )
    }

    const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : ''
    const name = typeof payload.name === 'string' ? payload.name.trim() : ''
    const referredBy = typeof payload.referredBy === 'string' ? payload.referredBy.trim().toUpperCase() : ''

    if (!email) {
      return new Response(
        JSON.stringify({ error: 'Email is required' }),
        { status: 400, headers: corsHeaders }
      )
    }

    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: 'Invalid email format' }),
        { status: 400, headers: corsHeaders }
      )
    }

    if (!name) {
      return new Response(
        JSON.stringify({ error: 'Name is required' }),
        { status: 400, headers: corsHeaders }
      )
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')! // injected automatically by Supabase
    )

    const { data: existingUser, error: existingUserError } = await supabase
      .from('waitlist')
      .select('id, referral_code, created_at')
      .ilike('email', email)
      .maybeSingle()

    if (existingUserError) throw existingUserError

    if (existingUser) {
      const { count } = await supabase
        .from('waitlist')
        .select('id', { count: 'exact', head: true })
        .lte('created_at', existingUser.created_at)

      return new Response(
        JSON.stringify({
          success: true,
          alreadyOnList: true,
          referralCode: existingUser.referral_code,
          position: count || 1,
          message: 'Already on the list',
        }),
        { status: 200, headers: corsHeaders }
      )
    }

    if (referredBy) {
      const { data: referrer, error: referrerError } = await supabase
        .from('waitlist')
        .select('referral_code')
        .eq('referral_code', referredBy)
        .maybeSingle()

      if (referrerError) throw referrerError

      if (!referrer) {
        return new Response(
          JSON.stringify({ error: 'Invalid referral code' }),
          { status: 400, headers: corsHeaders }
        )
      }
    }

    let referralCode = ''
    let isUnique = false
    let attempts = 0
    const maxAttempts = 10

    while (!isUnique && attempts < maxAttempts) {
      const candidate = generateReferralCode()
      const { data: existingCode, error: existingCodeError } = await supabase
        .from('waitlist')
        .select('referral_code')
        .eq('referral_code', candidate)
        .maybeSingle()

      if (existingCodeError) throw existingCodeError

      if (!existingCode) {
        referralCode = candidate
        isUnique = true
      }

      attempts += 1
    }

    if (!isUnique) {
      return new Response(
        JSON.stringify({ error: 'Failed to generate unique referral code' }),
        { status: 500, headers: corsHeaders }
      )
    }

    const { data: newEntry, error } = await supabase
      .from('waitlist')
      .insert({
        name,
        email,
        referral_code: referralCode,
        referred_by: referredBy || null,
      })
      .select('id, referral_code, created_at')
      .single()

    if (error) {
      if (error.code === '23505') {
        const { data: conflictUser, error: conflictUserError } = await supabase
          .from('waitlist')
          .select('referral_code, created_at')
          .ilike('email', email)
          .maybeSingle()

        if (conflictUserError) throw conflictUserError

        const { count: conflictPosition } = conflictUser
          ? await supabase
              .from('waitlist')
              .select('id', { count: 'exact', head: true })
              .lte('created_at', conflictUser.created_at)
          : { count: null }

        return new Response(
          JSON.stringify({
            success: true,
            alreadyOnList: true,
            referralCode: conflictUser?.referral_code ?? null,
            position: conflictPosition || null,
            message: 'Already on the list',
          }),
          { status: 200, headers: corsHeaders }
        )
      }

      throw error
    }

    if (referredBy) {
      const { error: updateError } = await supabase.rpc('increment_referral_count', {
        code: referredBy,
      })

      if (updateError) {
        // Referral bonus should not block a successful waitlist signup.
        const { data: referrer, error: referrerFetchError } = await supabase
          .from('waitlist')
          .select('referral_count')
          .eq('referral_code', referredBy)
          .maybeSingle()

        if (!referrerFetchError && referrer) {
          await supabase
            .from('waitlist')
            .update({ referral_count: (referrer.referral_count || 0) + 1 })
            .eq('referral_code', referredBy)
        }
      }
    }

    const { count } = await supabase
      .from('waitlist')
      .select('id', { count: 'exact', head: true })
      .lte('created_at', newEntry.created_at)

    return new Response(
      JSON.stringify({
        success: true,
        referralCode: newEntry.referral_code,
        position: count || 1,
        message: 'Successfully joined the waitlist!',
      }),
      { status: 200, headers: corsHeaders }
    )

  } catch {
    return new Response(
      JSON.stringify({ error: 'Something went wrong' }),
      { status: 500, headers: corsHeaders }
    )
  }
})