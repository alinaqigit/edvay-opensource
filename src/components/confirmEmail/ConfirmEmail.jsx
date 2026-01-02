import React from "react";

const ConfirmEmail = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-orange-50 flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-24 pb-12">
      <div className="max-w-2xl w-full text-center">
        {/* Icon/Visual Element */}
        <div className="mb-6 sm:mb-8 flex justify-center">
          <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-orange-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
            <svg
              className="w-10 h-10 sm:w-12 sm:h-12 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-800 mb-3 sm:mb-4 px-4">
          Check Your Inbox
        </h1>

        {/* Subheading */}
        <p className="text-base sm:text-lg md:text-xl text-slate-600 mb-6 sm:mb-8 max-w-xl mx-auto px-4">
          We've sent a confirmation email to your inbox. Please click the link
          in the email to verify your account and complete your registration.
        </p>

        {/* Additional Information */}
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-5 sm:p-6 md:p-8 border border-slate-100">
          <p className="text-sm sm:text-base text-slate-700 mb-3 sm:mb-4">
            <span className="font-semibold text-orange-500">
              Didn't receive the email?
            </span>
          </p>
          <ul className="text-xs sm:text-sm text-slate-600 space-y-2 text-left max-w-md mx-auto">
            <li className="flex items-start">
              <span className="text-orange-400 mr-2">•</span>
              <span>Check your spam or junk folder</span>
            </li>
            <li className="flex items-start">
              <span className="text-orange-400 mr-2">•</span>
              <span>Make sure you entered the correct email address</span>
            </li>
            <li className="flex items-start">
              <span className="text-orange-400 mr-2">•</span>
              <span>Wait a few minutes and refresh your inbox</span>
            </li>
          </ul>
        </div>

        {/* Footer Note */}
        <p className="mt-6 sm:mt-8 text-xs sm:text-sm text-slate-500 px-4">
          Need help? Contact our support team at{" "}
          <a
            href="mailto:support@edvay.com"
            className="text-orange-500 hover:text-orange-600 font-medium transition-colors break-all"
          >
            support@edvay.com
          </a>
        </p>
      </div>
    </div>
  );
};

export default ConfirmEmail;
