import ConfirmEmail from '../../components/confirmEmail/ConfirmEmail';

const BASE_URL = 'https://edvay.com';

export const metadata = {
  title: 'Confirm Your Email - Edvay',
  description: 'Check your inbox to confirm your email address and complete your Edvay registration.',
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: `${BASE_URL}/email-confirmation`,
  },
};

export default function EmailConfirmation() {
  return <ConfirmEmail />;
}
