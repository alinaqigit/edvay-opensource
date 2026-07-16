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
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[rgba(88,204,2,0.18)] to-transparent blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[-15%] left-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[rgba(28,176,246,0.15)] to-transparent blur-[80px] pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 hero-grid pointer-events-none" />

      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
        <div className="mb-6 animate-bounce">
          <span className="text-9xl font-black gradient-text tracking-tight select-none">
            404
          </span>
        </div>

        <h1 className="text-4xl font-extrabold text-[#1B2036] tracking-tight mb-4 lowercase">
          lost in space?
        </h1>

        <p className="text-lg text-[#4B5563] mb-10 max-w-md mx-auto">
          The page you are looking for might have been removed, had its name changed,
          or is temporarily unavailable. Let's get you back on track!
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link
            href="/"
            className="btn-primary btn-large inline-flex items-center justify-center min-w-[180px] text-center"
            style={{ textDecoration: 'none' }}
          >
            back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
