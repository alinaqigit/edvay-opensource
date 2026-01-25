import { createClient } from "@supabase/supabase-js";
import { SUPABASE_CONFIG } from "../config/supabase.config";

let supabase = null;

function ensureClient() {
  if (supabase) return supabase;
  const url = SUPABASE_CONFIG.URL;
  const key = SUPABASE_CONFIG.PUBLISHABLE_KEY;

  if (!url || !key) {
    console.error(
      "Supabase configuration missing. Ensure VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY are set."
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

export const login = async (email, password) => {
  const client = ensureClient();
  if (!client) {
    throw new Error("Authentication is not configured.");
  }
  const credentials = {
    email,
    password,
  };

  // try to log in the user using supabase auth
  const { data, error } = await client.auth.signInWithPassword(credentials);

  // if there was an error, thorw it
  if (error) {
    throw new Error(error.message);
  }

  // finally return the session
  return data;
};

export const signup = async (name, email, password) => {
  const client = ensureClient();
  if (!client) {
    throw new Error("Authentication is not configured.");
  }
  const credentials = {
    full_name: name,
    email,
    password,
  };

  // try to sign up the user using supabase auth
  const { data, error } = await client.auth.signUp({
    email: credentials.email,
    password: credentials.password,
    options: {
      data: {
        full_name: credentials.full_name,
      },
    },
  });

  // if there was an error, throw it
  if (error) {
    throw new Error(error.message);
  }

  // finally return the session
  return data;
};

export const logout = async () => {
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

export const getCurrentSession = async () => {
  const client = ensureClient();
  if (!client) {
    return { session: null, user: null };
  }
  const userData = await client.auth.getSession();
  const user = await client.auth.getUser();

  return { session: userData.data.session, user: user.data.user };
};

export const getCurrentUser = async () => {
  const client = ensureClient();
  if (!client) {
    return null;
  }
  const userData = await client.auth.getUser();

  return userData.data.user;
};

export const reVerifySession = async () => {
  /*
    Refreshes the current session to ensure it's valid.
  */
  const client = ensureClient();
  if (!client) {
    throw new Error("Authentication is not configured.");
  }
  const currentSession = (await getCurrentSession()).session;

  // Check if there's an active session
  if (!currentSession) {
    throw new Error("No active session found.");
  }

  // Refresh the session
  const { data, error } = await client.auth.refreshSession();
  if (error) {
    throw new Error(error.message);
  }

  // Return the refreshed session
  return data;
};
