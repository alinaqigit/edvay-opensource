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
  return NextResponse.json(
    { error: "Applications are now closed." },
    { status: 400 }
  );

  try {
    const body = await request.json();
    const {
      role,
      name,
      email,
      mode,
      skills,
      howYouKnowUs,
      craziestThing,
      whyApplying,
      whyPerfect,
      projectsLinks,
      driveLink,
      anythingElse,
    } = body;

    // Validate required fields
    if (
      !role ||
      !name ||
      !email ||
      !mode ||
      !skills ||
      !howYouKnowUs ||
      !craziestThing ||
      !whyApplying ||
      !whyPerfect ||
      !projectsLinks ||
      !driveLink
    ) {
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

    // Insert new careers application
    const { error: insertError } = await supabase
      .from("careers_applications")
      .insert({
        role,
        name,
        email: email.toLowerCase(),
        mode,
        skills,
        how_you_know_us: howYouKnowUs,
        craziest_thing: craziestThing,
        why_applying: whyApplying,
        why_perfect: whyPerfect,
        projects_links: projectsLinks,
        drive_link: driveLink,
        anything_else: anythingElse || null,
      });

    if (insertError) {
      console.error("Insert error:", insertError);
      return NextResponse.json(
        { error: "Failed to save application." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your application has been successfully received!",
    });
  } catch (error) {
    console.error("Careers API error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 },
    );
  }
}
