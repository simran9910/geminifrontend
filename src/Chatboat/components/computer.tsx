import React from "react";
import { useNavigate } from "react-router-dom";

import aiBg from "../icons/Ai/ai-bg1.jpg";
import aiGif from "../icons/Ai/Robots/robotGif.gif";
import arrow from "../icons/vector-blue-arrow.png";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <div
      className="w-full min-h-screen relative bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ backgroundImage: `url(${aiBg})` }}
    >
      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/60" />

      {/* FLOAT ANIMATION */}
      <style>{`
        @keyframes float {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .float {
          animation: float 5s ease-in-out infinite;
        }
      `}</style>

      {/* 🤖 ROBOT + CIRCULAR ARROWS */}
      <div
        className="
          absolute 
          right-1 bottom-2
          sm:right-6 sm:bottom-6
          md:right-20 md:bottom-16
          z-10
          scale-[0.65]
          sm:scale-[0.8]
          md:scale-100
        "
      >
        <div className="
          relative 
          w-[240px] h-[240px]
          sm:w-[300px] sm:h-[300px]
          md:w-[420px] md:h-[420px]
        ">
          {[
            { text: "WhatsApp Chatbot 💬", angle: 0 },
            { text: "Website Chatbot 🌐", angle: 45 },
            { text: "Voice Chatbot 🎙️", angle: 90 },
            { text: "24×7 Support ⚡", angle: 135 },
            { text: "Human-like Replies 🤖", angle: 180 },
            { text: "Smart Lead Capture 📥", angle: 225 },
            { text: "AI Automation 🚀", angle: 270 },
            { text: "Fast Response 🔗", angle: 315 },
          ].map((item, i) => (
            <div
              key={i}
              className="absolute inset-0 flex items-center justify-center"
              style={{ transform: `rotate(${item.angle}deg)` }}
            >
              {/* ARROW */}
              <img
                src={arrow}
                alt="arrow"
                className="absolute top-0 w-8 sm:w-10 md:w-16"
              />

              {/* TEXT */}
              <div
                className="
                  absolute 
                  top-[-30px] 
                  sm:top-[-26px] 
                  md:top-[-12px]
                  bg-white text-black 
                  px-2 py-1 
                  text-[9px] sm:text-[10px] md:text-sm
                  rounded-full shadow-lg 
                  whitespace-nowrap
                "
                style={{ transform: `rotate(-${item.angle}deg)` }}
              >
                {item.text}
              </div>
            </div>
          ))}

          {/* 🤖 ROBOT CENTER */}
          <img
            src={aiGif}
            alt="AI Robot"
            className="
              absolute inset-0 m-auto
              w-24 sm:w-32 md:w-48
              drop-shadow-2xl
              pointer-events-none
            "
          />
        </div>
      </div>

      {/* HERO CONTENT */}
      <div
        className="
          relative z-20 min-h-screen
          flex flex-col justify-center
          items-center md:items-start
          text-center md:text-left
          px-4 sm:px-6 md:px-16
          max-w-full md:max-w-2xl
        "
      >
        <p className="
          text-[10px] sm:text-sm 
          text-gray-300 mb-3 
          tracking-widest 
          flex items-center gap-2
        ">
          <img src={arrow} alt="Arrow" className="w-10 sm:w-16" />
          YOUR TIME MATTERS
        </p>

        <h1
          className="
            text-white 
            text-2xl sm:text-4xl md:text-5xl
            font-bold mb-6 
            leading-snug
          "
        >
          — Let AI reply while you grow your business
        </h1>

        <button
          onClick={() => navigate("/contact")}
          className="
            px-5 py-3 sm:px-6
            bg-gradient-to-r from-blue-600 to-teal-500
            hover:from-blue-700 hover:to-teal-600
            text-white font-semibold
            rounded-full shadow-lg
            transition-all
            flex items-center gap-2
            text-sm sm:text-base
          "
        >
          BUILD YOUR AI CHATBOT – IT’S FREE
          <span className="text-lg sm:text-xl">→</span>
        </button>
      </div>
    </div>
  );
};

export default HeroSection;
