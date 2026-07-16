import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { SUPABASE_CONFIG } from "@/lib/supabase";

function getSupabase() {
  return createClient(
    SUPABASE_CONFIG.URL,
    SUPABASE_CONFIG.PUBLISHABLE_KEY,
  );
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { firstName, lastName, company, email, country, users, details } = body;

    // Validate required fields
    if (!firstName || !lastName || !company || !email || !country || !users) {
      return NextResponse.json(
        { error: "Required fields are missing." },
        { status: 400 },
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format." },
        { status: 400 },
      );
    }

    const supabase = getSupabase();

    // Insert new B2B inquiry
    const { error: insertError } = await supabase
      .from("b2b_inquiries")
      .insert({
        first_name: firstName,
        last_name: lastName,
        company,
        email: email.toLowerCase(),
        country,
        users,
        details: details || null,
      });

    if (insertError) {
      console.error("Insert error:", insertError);
      return NextResponse.json(
        { error: "Failed to save inquiry." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your request has been successfully received!",
    });
  } catch (error) {
    console.error("B2B API error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 },
    );
  }
}
