import React from "react";

import img2 from "../icons/feature/feature-img02.png";
import img3 from "../icons/feature/feature-img03.png";
import img4 from "../icons/feature/feature-img04.png";
import img5 from "../icons/feature/feature-img05.png";
import logo from "../icons/Ai/Robots/AI-1.png";


// ✅ AI GIF
import aiIcon from "../icons/artificial-intelligence-11761.gif";

// ✅ BACKGROUND IMAGE
 import aiBg from "../icons/Ai/ai-bg1.jpg";



const features = [
  {
    title: "Whatsapp Chatbot",
    description:
      "Level up your WhatsApp conversations with real-time AI decision support.",
    img: img2,
  },
  {
    title: "Voice Agent Chatbot",
    description:
      "Talk to your customers the smart way with AI Voice Automation.",
    img: img4,
  },
  {
    title: "Website Live Chat",
    description:
      "Engage website visitors with instant AI-powered support.",
    img: img3,
  },
  {
    title: "Custom Chatbot",
    description:
      "Exciting AI automation features launching soon.",
    img: img5,
  },
];

const FeatureCards = () => {
  return (
    <>

      {/* MAIN WRAPPER WITH BACKGROUND */}
      <div
        className="relative w-full pt-10 pb-8 flex flex-col items-center overflow-hidden"
        style={{
          backgroundImage: `url(${aiBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-[#050b1a]/90 z-0" />

        {/* CONTENT */}
        <div className="relative z-10 w-full flex flex-col items-center">

          {/* HERO */}
          <div className="w-full max-w-7xl px-2 mt-20 mb-2">
            <div className="flex items-center gap-4 mb-6">
              <img
                src={logo}
                alt="Logo"
                className="w-28 h-28 sm:w-32 sm:h-32 object-contain"
              />
              <p className="text-cyan-400 text-2xl sm:text-3xl md:text-4xl font-bold tracking-wide uppercase border-b-4 border-cyan-400 pb-2">
                Gemini Chatbot Features ...
              </p>
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-4 mt-2">
              <img
                src={aiIcon}
                alt="AI Icon"
                className="w-60 md:w-72 lg:w-80 object-contain"
              />

              <h2 className="text-white text-3xl sm:text-5xl lg:text-6xl font-bold border-b-2 border-white/20 pb-2">
                Build the perfect customer-facing AI agent ....
              </h2>
            </div>
          </div>

          {/* FEATURES */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-[90%] max-w-7xl mt-4">
            {features.map((item, i) => (
              <div
                key={i}
                className="relative rounded-2xl p-[1px] bg-gradient-to-b from-cyan-400/40 to-blue-600/10"
              >
                <div className="bg-[#0a0f1f]/95 rounded-2xl overflow-hidden backdrop-blur-md">
                  <div className="relative h-[220px] p-4">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover rounded-xl"
                    />

                    {item.logo && (
                      <img
                        src={item.logo}
                        alt="logo"
                        className="absolute top-1/2 left-1/2 w-20 -translate-x-1/2 -translate-y-1/2"
                      />
                    )}
                  </div>

                  <div className="p-5 text-center">
                    <h3 className="text-white text-lg font-semibold">
                      {item.title}
                    </h3>
                    <p className="text-white/70 text-sm mt-2">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

    </>
  );
};

export default FeatureCards;
