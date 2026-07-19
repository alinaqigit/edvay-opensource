export const isValidEmail = (email: string | null | undefined): boolean => {
  if (!email) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isPasswordStrongEnough = (password: string | null | undefined, minLength: number = 8): boolean => {
  return !!(password && password.length >= minLength);
};
