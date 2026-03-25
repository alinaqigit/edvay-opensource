// CONFIGURATION FOR SUPABASE CONNECTION
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if(url === undefined || publishableKey === undefined) {
  throw new Error("Supabase configuration is missing. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in your environment variables.");
}

export const SUPABASE_CONFIG = {
  URL: url,
  PUBLISHABLE_KEY: publishableKey,
};
