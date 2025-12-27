import { API_ENDPOINTS } from "../config/api";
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

  console.log("trying to login with credentials: ", { credentials });
  const session = await supabase.auth.signInWithPassword(credentials);
  console.log("Attempted to login with this session in return: ", { session });

  console.log(session);
  // const response = await fetch(API_ENDPOINTS.LOGIN, {
  //   method: "POST",
  //   headers: {
  //     "Content-Type": "application/json",
  //     Accept: "application/json",
  //   },
  //   body: JSON.stringify(requestPayload),
  // });

  // const data = await response.json();

  // if (!response.ok) {
  //   throw new Error(data.message || `HTTP error! Status: ${response.status}`);
  // }

  return session;
};

export const signup = async (name, email, password) => {
  const requestPayload = {
    name,
    email,
    password,
  };

  // This is a mock API call. In a real application, you would have
  // a corresponding API endpoint in your backend.
  console.log("Signing up with:", requestPayload);

  // Simulate a successful signup after a short delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        user: { name, email },
        token: "mock-jwt-token-for-signup",
      });
    }, 1000);
  });
};
