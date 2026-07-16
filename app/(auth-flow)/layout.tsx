import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createServerClient } from "@supabase/ssr";
import ConfirmEmail from "@/components/confirmEmail/ConfirmEmail";

export default async function AuthFlowLayout({
  children,
}: {
  children: ReactNode;
}) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.warn("Supabase environment variables not configured");
    return <>{children}</>;
  }

  const cookieStore = await cookies();
  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          cookieStore.set(name, value, options);
        });
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    const isEmailConfirmed = !!(user.email_confirmed_at || user.confirmed_at);

    if (!isEmailConfirmed) {
      return <ConfirmEmail />;
    }

    const { data: pupil } = await supabase
      .from("pupil")
      .select("is_complete")
      .eq("user_id", user.id)
      .maybeSingle();

    if (pupil?.is_complete) {
      redirect("/chat");
    } else {
      redirect("/onboarding");
    }
  }

  return <>{children}</>;
}
