import React from "react";
import { Check, X } from "lucide-react";
import aiBg from "../icons/Ai/ai-bg33.jpg";
import robotImg1 from "../icons/Ai/Robots/AI-1.png";
import robotImg2 from "../icons/Ai/Robots/sad-robot-3d-icon-png-download-7746759-removebg-preview.png";



const ComparisonSection = () => {
  const withoutPoints = [
    "Losing customers from slow or unresponsive support.",
    "Wasting time on repetitive questions.",
    "Spending hours writing support replies manually.",
    "Support unavailable when customers need it most.",
    "Dealing with support issues at 3 AM.",
    "Struggling with language issues.",
    "Choosing a complex journey (why make it harder?).",
  ];

  const withPoints = [
    "Instant and accurate answers 24/7.",
    "Reduce interested customer loss and churn.",
    "Sleep peacefully at 3 AM.",
    "Deliver top-tier support & boost satisfaction.",
    "Focus on high-value business tasks.",
    "Save time with AI-assisted replies.",
    "Scale effortlessly with AI.",
  ];

  return (
    /* ===== OUTSIDE BACKGROUND ===== */
    <div
      className="relative w-full py-24 px-4 bg-cover bg-center"
      style={{ backgroundImage: `url(${aiBg})` }}
    >
      {/* Outside dark overlay */}
      <div className="absolute inset-0 bg-[#050b18]/90" />

      {/* Robot animation */}
      <style>{`
        @keyframes robotWave {
          0% { transform: rotate(0deg); }
          25% { transform: rotate(6deg); }
          50% { transform: rotate(0deg); }
          75% { transform: rotate(-6deg); }
          100% { transform: rotate(0deg); }
        }
        .robot-wave {
          animation: robotWave 3s ease-in-out infinite;
          transform-origin: bottom center;
        }
      `}</style>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">
            Why Choose{" "}
            <span className="text-[#2bf4c5] border-b-4 border-[#2bf4c5]">
              geminichatx.com
            </span>
            ?
          </h1>
          <p className="mt-4 text-gray-300 text-lg">
            See the real difference AI makes for your business
          </p>
        </div>

        {/* Cards wrapper */}
        <div className="relative flex flex-col md:flex-row gap-12 items-stretch justify-center">

          {/* BIG SIDE ROBOTS */}
          <img
            src={robotImg1}
            className="hidden md:block absolute left-[-140px] top-1/2 -translate-y-1/2 w-[380px] opacity-15 blur-sm"
          />
          <img
            src={robotImg2}
            className="hidden md:block absolute right-[-140px] top-1/2 -translate-y-1/2 w-[380px] opacity-15 blur-sm"
          />

          {/* ===== WITHOUT CARD ===== */}
          <div
            className="relative w-full md:w-1/2 rounded-2xl p-10 shadow-2xl overflow-hidden"
            style={{
              backgroundImage: `url(${aiBg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Card overlay */}
            <div className="absolute inset-0 bg-[#0a1627]/85 backdrop-blur-md" />

            <div className="relative z-10">
              <h2 className="flex items-center justify-center gap-4
                text-2xl md:text-3xl font-semibold text-white
                mb-8 pb-4 border-b border-white/20 whitespace-nowrap">
                <img
                  src={robotImg2}
                  alt="Robot"
                  className="w-20 h-20 md:w-24 md:h-24 robot-wave"
                />
                Without geminichatx.com Chatbot
              </h2>

              <ul className="space-y-5 text-gray-300 text-base">
                {withoutPoints.map((point, i) => (
                  <li key={i} className="flex gap-3">
                    <X className="text-red-500 mt-1" size={22} />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* VS */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="w-16 h-16 rounded-full bg-[#2bf4c5] flex items-center justify-center text-black font-bold text-lg shadow-xl">
              VS
            </div>
          </div>

          {/* ===== WITH CARD ===== */}
          <div
            className="relative w-full md:w-1/2 rounded-2xl p-10 shadow-2xl overflow-hidden"
            style={{
              backgroundImage: `url(${aiBg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Card overlay */}
            <div className="absolute inset-0 bg-[#0a1627]/85 backdrop-blur-md" />

            <div className="relative z-10">
           <h2 className="flex items-center justify-center gap-4
                text-2xl md:text-3xl font-semibold text-white
                mb-8 pb-4 border-b border-white/20 whitespace-nowrap">
                <img
                  src={robotImg1}
                  alt="Robot"
                  className="w-20 h-20 md:w-24 md:h-24 robot-wave"
                />
                With geminichatx.com Chatbot
              </h2>

              <ul className="space-y-5 text-gray-300 text-base">
                {withPoints.map((point, i) => (
                  <li key={i} className="flex gap-3">
                    <Check className="text-[#2bf4c5] mt-1" size={22} />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ComparisonSection;
