import React from "react";
import aiBg from "../icons/Ai/aibg1.webp";

const PrivacyPolicy: React.FC = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat text-gray-200 px-6 py-16 relative"
      style={{ backgroundImage: `url(${aiBg})` }}
    >
      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#021027]/80 via-[#031b3f]/70 to-[#020b1a]/90 pointer-events-none" />

      {/* CONTENT */}
      <div className="relative z-10  mt-20 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-white text-center underline">
          Privacy Policy...
        </h1>

        <p className="mb-4">
          Your privacy is important to us. This privacy policy explains how we
          collect, use, and protect your personal information when you use
          geminichatx.com.
        </p>

        <ol className="list-decimal list-inside space-y-3">
          <li>
            <strong>Information Collection:</strong> We may collect personal
            information like name, email, and usage data.
          </li>
          <li>
            <strong>Use of Information:</strong> Your data may be used to
            improve our services and communicate updates.
          </li>
          <li>
            <strong>Data Security:</strong> We take measures to protect your
            information, but cannot guarantee absolute security.
          </li>
          <li>
            <strong>Third-Party Sharing:</strong> We do not sell your
            information. We may share data with trusted third parties for
            services.
          </li>
          <li>
            <strong>Cookies:</strong> We may use cookies to enhance user
            experience.
          </li>
        </ol>

        <p className="mt-6">
          By using our website, you consent to our privacy practices.
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
