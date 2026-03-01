import AuthClient from './AuthClient';

export const metadata = {
  title: 'Auth - Edvay',
  description: 'Sign in or create an account to access Edvay.',
};

export default function AuthPage() {
  return <AuthClient />;
}
