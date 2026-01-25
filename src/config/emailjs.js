// EmailJS Configuration
// Values are loaded from environment variables (.env file)
// In Vite, environment variables must be prefixed with VITE_

export const EMAILJS_CONFIG = {
  SERVICE_ID: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  TEMPLATE_ID: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  PUBLIC_KEY: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

export const recipientEmail = import.meta.env.VITE_RECIPIENT_EMAIL;