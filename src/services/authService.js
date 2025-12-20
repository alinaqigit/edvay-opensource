import { API_ENDPOINTS } from '../config/api';

export const login = async (email, password) => {
  const requestPayload = {
    email,
    password,
  };

  const response = await fetch(API_ENDPOINTS.LOGIN, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify(requestPayload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || `HTTP error! Status: ${response.status}`);
  }

  return data;
};

export const signup = async (name, email, password) => {
  const requestPayload = {
    name,
    email,
    password,
  };

  // This is a mock API call. In a real application, you would have
  // a corresponding API endpoint in your backend.
  console.log('Signing up with:', requestPayload);
  
  // Simulate a successful signup after a short delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        user: { name, email },
        token: 'mock-jwt-token-for-signup',
      });
    }, 1000);
  });
};
