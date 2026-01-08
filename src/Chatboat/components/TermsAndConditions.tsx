import React from "react";
import aiBg from "../icons/Ai/ai-bg1.jpg";

const TermsAndConditions: React.FC = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat text-gray-200 px-6 py-16"
      style={{ backgroundImage: `url(${aiBg})` }}
    >
      {/* HUE / DARK OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#021027]/80 via-[#031b3f]/70 to-[#020b1a]/90 pointer-events-none" />

      {/* CONTENT */}
      <div className="relative z-10 max-w-4xl mt-20 mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-white text-center underline">
          Terms & Conditions...
        </h1>

        <p className="mb-4">
          Welcome to geminichatx.com. By accessing or using this website, you
          agree to comply with and be bound by the following terms and
          conditions:
        </p>

        <ol className="list-decimal list-inside space-y-3">
          <li>
            <strong>Use of Website:</strong> You agree to use this website only
            for lawful purposes.
          </li>
          <li>
            <strong>Intellectual Property:</strong> All content, logos, and
            trademarks belong to their respective owners.
          </li>
          <li>
            <strong>Limitation of Liability:</strong> We are not responsible
            for any damages resulting from your use of this website.
          </li>
          <li>
            <strong>External Links:</strong> This site may contain links to
            other websites. We are not responsible for their content.
          </li>
          <li>
            <strong>Changes:</strong> We may update these terms at any time
            without notice.
          </li>
        </ol>

        <p className="mt-6">
          By using this website, you agree to these terms and conditions.
        </p>
      </div>
    </div>
  );
};

export default TermsAndConditions;
