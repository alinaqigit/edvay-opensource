import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { SUPABASE_CONFIG } from "./supabase";

let supabase: SupabaseClient | null = null;

function ensureClient(): SupabaseClient | null {
  if (supabase) return supabase;
  const url = SUPABASE_CONFIG.URL;
  const key = SUPABASE_CONFIG.PUBLISHABLE_KEY;

  if (!url || !key) {
    console.error(
      "Supabase configuration missing. Ensure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set."
    );
    return null;
  }

  supabase = createClient(url, key, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });
  return supabase;
}

export const login = async (email: string, password: string): Promise<any> => {
  const client = ensureClient();
  if (!client) {
    throw new Error("Authentication is not configured.");
  }
  const credentials = {
    email,
    password,
  };

  const { data, error } = await client.auth.signInWithPassword(credentials);

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

export const signup = async (email: string, password: string): Promise<any> => {
  const client = ensureClient();
  if (!client) {
    throw new Error("Authentication is not configured.");
  }

  const { data, error } = await client.auth.signUp({
    email,
    password,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

export const logout = async (): Promise<boolean> => {
  const client = ensureClient();
  if (!client) {
    throw new Error("Authentication is not configured.");
  }
  const { error } = await client.auth.signOut();
  if (error) {
    throw new Error(error.message);
  }
  return true;
};

export const getCurrentSession = async (): Promise<{ session: any; user: any }> => {
  const client = ensureClient();
  if (!client) {
    return { session: null, user: null };
  }
  const userData = await client.auth.getSession();
  const user = await client.auth.getUser();

  return { session: userData.data.session, user: user.data.user };
};

export const getCurrentUser = async (): Promise<any> => {
  const client = ensureClient();
  if (!client) {
    return null;
  }
  const userData = await client.auth.getUser();

  return userData.data.user;
};

export const reVerifySession = async (): Promise<any> => {
  const client = ensureClient();
  if (!client) {
    throw new Error("Authentication is not configured.");
  }
  const currentSession = (await getCurrentSession()).session;

  if (!currentSession) {
    throw new Error("No active session found.");
  }

  const { data, error } = await client.auth.refreshSession();
  if (error) {
    throw new Error(error.message);
  }

  return data;
};
