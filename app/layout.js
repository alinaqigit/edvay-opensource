import '../styles/globals.css';
import NavbarClient from '../components/layout/Navbar';
import FooterClient from '../components/layout/Footer';
import { AuthProvider } from '../contexts/AuthContext';

export const metadata = {
  title: 'Edvay - AI-Powered Learning Platform',
  description: 'An AI-powered learning platform designed to 10x learning for the Age of AI',
  icons: {
    icon: '/images/logo.ico',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <AuthProvider>
          <NavbarClient />
          <main>{children}</main>
          <FooterClient />
        </AuthProvider>
      </body>
    </html>
  );
}
