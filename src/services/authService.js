import { createClient } from "@supabase/supabase-js";
import { SUPABASE_CONFIG } from "../config/supabase.config";

const supabase = createClient(
  SUPABASE_CONFIG.URL,
  SUPABASE_CONFIG.PUBLISHABLE_KEY
);

export const login = async (email, password) => {
  const credentials = {
    email,
    password,
  };

  // try to log in the user using supabase auth
  const session = await supabase.auth.signInWithPassword(credentials);

  // if there was an error, thrw it
  if (session.error) {
    throw new Error(session.error.message);
  }

  // finally return the session
  return session;
};

export const signup = async (name, email, password) => {
  const credentials = {
    full_name: name,
    email,
    password,
  };

  // try to sign up the user using supabase auth
  const session = await supabase.auth.signUp({
    email: credentials.email,
    password: credentials.password,
    options: {
      data: {
        full_name: credentials.full_name,
      },
    },
  });

  // if there was an error, thrw it
  if (session.error) {
    throw new Error(session.error.message);
  }

  // finally return the session
  return session;
};
