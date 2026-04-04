import Link from 'next/link';

export const metadata = {
  title: 'Page Not Found - Edvay',
  description: 'The page you are looking for does not exist. Return to the Edvay homepage.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 via-orange-50 to-pink-50">
      <div className="text-center px-4">
        <div className="mb-8">
          <span className="text-8xl font-extrabold text-orange-500">404</span>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Oops! Page not found
        </h1>

        <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
          The page you are looking for might have been removed, had its name changed,
          or is temporarily unavailable.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-xl hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
          >
            Back to Home
          </Link>

          <Link
            href="/contact"
            className="px-6 py-3 bg-white text-gray-700 font-semibold rounded-xl border border-gray-200 hover:border-orange-300 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
          >
            Contact Support
          </Link>
        </div>

        <div className="mt-12">
          <p className="text-sm text-gray-500 mb-4">Or explore:</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/features"
              className="px-4 py-2 text-sm text-orange-600 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors"
            >
              Features
            </Link>
            <Link
              href="/pricing"
              className="px-4 py-2 text-sm text-orange-600 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="/about"
              className="px-4 py-2 text-sm text-orange-600 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors"
            >
              About
            </Link>
            <Link
              href="/waitlist"
              className="px-4 py-2 text-sm text-orange-600 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors"
            >
              Join Waitlist
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
