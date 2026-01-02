import { createClient } from "@supabase/supabase-js";
import { SUPABASE_CONFIG } from "../config/supabase.config";

const supabase = createClient(
  SUPABASE_CONFIG.URL,
  SUPABASE_CONFIG.PUBLISHABLE_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  }
);

export const login = async (email, password) => {
  const credentials = {
    email,
    password,
  };

  // try to log in the user using supabase auth
  const { data, error } = await supabase.auth.signInWithPassword(credentials);

  // if there was an error, thorw it
  if (error) {
    throw new Error(error.message);
  }

  // finally return the session
  return data;
};

export const signup = async (name, email, password) => {
  const credentials = {
    full_name: name,
    email,
    password,
  };

  // try to sign up the user using supabase auth
  const { data, error } = await supabase.auth.signUp({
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
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw new Error(error.message);
  }
  return true;
};

export const getCurrentSession = async () => {
  const userData = await supabase.auth.getSession();
  const user = await supabase.auth.getUser();

  return { session: userData.data.session, user: user.data.user };
};

export const getCurrentUser = async () => {
  const userData = await supabase.auth.getUser();

  return userData.data.user;
};

export const reVerifySession = async () => {
  /*
    Refreshes the current session to ensure it's valid.
  */

  const currentSession = (await getCurrentSession()).session;

  // Check if there's an active session
  if (!currentSession) {
    throw new Error("No active session found.");
  }

  // Refresh the session
  const { data, error } = await supabase.auth.refreshSession();
  if (error) {
    throw new Error(error.message);
  }

  // Return the refreshed session
  return data;
};
