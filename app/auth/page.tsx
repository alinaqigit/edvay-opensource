import AuthClient from './AuthClient';

const BASE_URL = 'https://edvay.com';

export const metadata = {
  title: 'Sign In - Edvay',
  description: 'Sign in or create an account to access your personalized AI learning dashboard on Edvay.',
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: `${BASE_URL}/auth`,
  },
};

export default function AuthPage() {
  return <AuthClient />;
}
