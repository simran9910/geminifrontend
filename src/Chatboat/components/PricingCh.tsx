import React, { useState } from "react";
import { Check } from "lucide-react";
import pricing1 from "../icons/pricing-icon02.svg";
import pricing2 from "../icons/pricing-icon01.svg";
import moneyIcon from "../icons/money-icegif-22-unscreen.gif";
import sectionBg from "../icons/Ai/ai-bg3.jpg"; // section background
import cardBg from "../icons/pricing-bg01.png"; // card background

const PricingSection: React.FC = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <>
      <div
        className="w-full py-24 px-4 text-white bg-cover bg-center"
        style={{ backgroundImage: `url(${sectionBg})` }}
      >
        {/* HEADING */}
        <div className="text-center mt-15 mb-20">
          <p className="text-sm tracking-widest text-[#00eaff] mb-2">
            PRICING PLANS
          </p>

          <h1 className="text-5xl md:text-6xl font-bold tracking-wide flex flex-col md:flex-row items-center justify-center gap-4">
            Simple
            <img
              src={moneyIcon}
              alt="Money Icon"
              className="inline-block w-12 h-12 md:w-16 md:h-16"
            />
            <span className="border-b-4 border-[#2bf4c5] pb-1">
              flexible pricing
            </span>
          </h1>
        </div>

        {/* PLANS WRAPPER */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* FREE PLAN */}
          <div
            className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#1b2941]"
            style={{
              backgroundImage: `url(${cardBg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="bg-[#070d1c]/70 p-10 rounded-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#202d50] to-[#0a1627] flex items-center justify-center">
                  <img src={pricing1} alt="Pricing Icon" className="w-8 h-8" />
                </div>
                <span className="bg-gray-700 text-xs px-3 py-1 rounded-full">
                  FREE PLAN
                </span>
              </div>

              <h2 className="text-4xl font-bold">₹0</h2>
              <p className="text-gray-400 text-sm -mt-1 mb-8">
                / 1-Month Free Trial
              </p>

              <button className="w-full py-3 rounded-full bg-gradient-to-r from-[#1a2340] to-[#0fd3b0] text-white text-lg font-semibold shadow-lg hover:opacity-90 transition">
                GET STARTED FREE
              </button>

              <ul className="mt-8 space-y-4 text-gray-300">
                {[
                  "Basic AI chatbot.",
                  "Up to 1,000 conversations/month.",
                  "Single language support.",
                  "Basic integrations (website widget only).",
                  "Standard response speed.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="text-[#0fd3b0] mt-1" size={20} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* PREMIUM PLAN */}
          <div
            className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#1b2941]"
            style={{
              backgroundImage: `url(${cardBg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="bg-[#070d1c]/70 p-10 rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#202d50] to-[#0a1627] flex items-center justify-center">
                  <img src={pricing2} alt="Pricing Icon" className="w-8 h-8" />
                </div>
                <span className="bg-[#00f29b] text-black text-xs px-3 py-1 rounded-full font-semibold">
                  PREMIUM PLAN
                </span>
              </div>

              <h2 className="text-4xl font-bold">
                ₹{isYearly ? "529" : "49"}
              </h2>
              <p className="text-gray-400 text-sm -mt-1 mb-6">
                {isYearly ? "/Yearly (10% off)" : "/Per-Month"}
              </p>

              <div className="flex items-center gap-4 mb-8">
                <span className="text-sm text-gray-300">Monthly</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isYearly}
                    onChange={() => setIsYearly(!isYearly)}
                    className="sr-only peer"
                  />
                  <div className="w-14 h-7 bg-gray-600 rounded-full peer-checked:bg-[#0fd3b0] transition"></div>
                  <div className="absolute left-1 top-1 w-5 h-5 bg-white rounded-full peer-checked:translate-x-7 transition"></div>
                </label>
                <span className="text-sm text-gray-300">Yearly 10% off</span>
              </div>

              <button className="w-full py-3 rounded-full bg-gradient-to-r from-[#1a2340] to-[#0fd3b0] text-white text-lg font-semibold shadow-lg hover:opacity-90 transition">
                SUBSCRIBE TO PRO
              </button>

              <ul className="mt-10 space-y-4 text-gray-300">
                {[
                  "Everything in Free Plan +",
                  "Unlimited conversations/month.",
                  "AI NLP training & smarter detection.",
                  "Priority customer support.",
                  "Multi-language chatbot (20+ languages).",
                  "Advanced analytics & conversation insights.",
                  "WhatsApp, Messenger, Shopify, Zapier integrations.",
                  "Enterprise-level security.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="text-[#0fd3b0] mt-1" size={20} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PricingSection;
