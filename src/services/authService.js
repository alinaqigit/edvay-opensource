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
