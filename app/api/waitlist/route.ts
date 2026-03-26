import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { SUPABASE_CONFIG } from "@/lib/supabase"

function getSupabase() {
  return createClient(
    SUPABASE_CONFIG.URL,
    SUPABASE_CONFIG.PUBLISHABLE_KEY,
  );
}

// Generate a random referral code
function generateReferralCode(length = 8) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, referredBy } = body;

    // Validate required fields
    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 },
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 },
      );
    }

    // Check if email already exists
    const { data: existingUser, error: checkError } = await getSupabase()
      .from("waitlist")
      .select("id, referral_code")
      .ilike("email", email)
      .single();

    if (existingUser) {
      return NextResponse.json(
        {
          error: "This email is already on the waitlist",
          referralCode: existingUser.referral_code,
        },
        { status: 409 },
      );
    }

    // If referredBy is provided, validate it exists
    if (referredBy) {
      const { data: referrer, error: referrerError } = await getSupabase()
        .from("waitlist")
        .select("referral_code")
        .eq("referral_code", referredBy)
        .single();

      if (!referrer) {
        return NextResponse.json(
          { error: "Invalid referral code" },
          { status: 400 },
        );
      }
    }

    // Generate unique referral code
    let referralCode = generateReferralCode();
    let isUnique = false;
    let attempts = 0;
    const maxAttempts = 10;

    while (!isUnique && attempts < maxAttempts) {
      const { data: existing } = await getSupabase()
        .from("waitlist")
        .select("referral_code")
        .eq("referral_code", referralCode)
        .single();

      if (!existing) {
        isUnique = true;
      } else {
        referralCode = generateReferralCode();
        attempts++;
      }
    }

    if (!isUnique) {
      return NextResponse.json(
        { error: "Failed to generate unique referral code" },
        { status: 500 },
      );
    }

    // Insert new waitlist entry
    const { data: newEntry, error: insertError } = await getSupabase()
      .from("waitlist")
      .insert({
        name,
        email: email.toLowerCase(),
        referral_code: referralCode,
        referred_by: referredBy || null,
      })
      .select("id, referral_code, created_at")
      .single();

    if (insertError) {
      console.error("Insert error:", insertError);
      return NextResponse.json(
        { error: "Failed to join waitlist" },
        { status: 500 },
      );
    }

    // If there was a referrer, increment their referral count
    if (referredBy) {
      const { error: updateError } = await getSupabase().rpc(
        "increment_referral_count",
        {
          code: referredBy,
        },
      );

      // If the function doesn't exist, try direct update
      if (updateError && updateError.code === "42883") {
        const { data: referrer } = await getSupabase()
          .from("waitlist")
          .select("referral_count")
          .eq("referral_code", referredBy)
          .single();

        if (referrer) {
          await getSupabase()
            .from("waitlist")
            .update({ referral_count: (referrer.referral_count || 0) + 1 })
            .eq("referral_code", referredBy);
        }
      }
    }

    // Get position in waitlist
    const { count } = await getSupabase()
      .from("waitlist")
      .select("id", { count: "exact", head: true })
      .lte("created_at", newEntry.created_at);

    return NextResponse.json({
      success: true,
      referralCode: newEntry.referral_code,
      position: count || 1,
      message: "Successfully joined the waitlist!",
    });
  } catch (error) {
    console.error("Waitlist API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

// Optional: GET endpoint to check waitlist status
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get("email");

    if (!email) {
      return NextResponse.json(
        { error: "Email parameter is required" },
        { status: 400 },
      );
    }

    const { data: user, error } = await getSupabase()
      .from("waitlist")
      .select("name, referral_code, referral_count, created_at")
      .ilike("email", email)
      .single();

    if (error || !user) {
      return NextResponse.json(
        { error: "Not found on waitlist" },
        { status: 404 },
      );
    }

    // Get position
    const { count } = await getSupabase()
      .from("waitlist")
      .select("id", { count: "exact", head: true })
      .lte("created_at", user.created_at);

    return NextResponse.json({
      name: user.name,
      referralCode: user.referral_code,
      referralCount: user.referral_count,
      position: count || 1,
    });
  } catch (error) {
    console.error("Waitlist GET error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
