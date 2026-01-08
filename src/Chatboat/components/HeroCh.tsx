import React, { useEffect, useState } from "react";
import userImg from "../icons/robot2.gif";
import aiBg from "../icons/Ai/ai-4.jpg";
import Button from "@/components/ui/button/Button";
import { useAuth } from "@/context/AuthContext";

export default function GeminiChatxHero() {
  const { setIsAuthModalOpen, setAuthState } = useAuth();
  const texts = [
    "Smarter conversations",
    "Build Intelligence",
    "Engage Users Seamlessly",
    "Powering Chats",
  ];

  const bubbleTexts = [
    "Hi, I’m GeminiChatx 🤖",
    "Your Smart AI Assistant",
    "Let’s Start Chatting 👋",
  ];

  const [textIndex, setTextIndex] = useState(0);
  const [bubbleIndex, setBubbleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % texts.length);
      setBubbleIndex((prev) => (prev + 1) % bubbleTexts.length);
    }, 5200);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* INTERNAL CSS */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0); }
        }

        .robot {
          animation: float 5s ease-in-out infinite;
        }

        /* 🌗 RIGHT SIDE LIGHT + LEFT SHADOW */
        .robot-right-light {
          filter:
            drop-shadow(-18px 20px 28px rgba(0, 0, 0, 0.45)) /* main shadow (left) */
            drop-shadow(18px 0 30px rgba(34, 211, 238, 0.45)) /* right cyan light */
            drop-shadow(12px -6px 16px rgba(255, 255, 255, 0.25)); /* highlight */
        }

        /* 🔥 FOOTER GLOW */
        .robot-footer-glow {
          position: absolute;
          bottom: -20px;
          left: 50%;
          transform: translateX(-50%);
          width: 70%;
          height: 32px;
          background: radial-gradient(
            ellipse at center,
            rgba(34, 211, 238, 0.55),
            rgba(34, 211, 238, 0.25),
            transparent 70%
          );
          filter: blur(18px);
          opacity: 0.9;
          z-index: -1;
        }

        .type-erase {
          display: inline-block;
          overflow: hidden;
          white-space: nowrap;
          border-right: 2px solid #22d3ee;
          animation:
            typing 2s steps(30, end),
            blink 0.7s step-end infinite,
            erase 1.6s steps(30, end) 3.6s forwards;
        }

        @keyframes typing {
          from { width: 0; }
          to { width: 100%; }
        }

        @keyframes erase {
          from { width: 100%; }
          to { width: 0; }
        }

        @keyframes blink {
          0%,50%,100% { border-color: #22d3ee; }
          25%,75% { border-color: transparent; }
        }

        @keyframes marqueeMove {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .animate-marquee {
          display: inline-flex;
          animation: marqueeMove 30s linear infinite;
        }
      `}</style>

      {/* HERO */}
      <section className="relative min-h-[100svh] bg-[#050b1a] overflow-hidden
                          px-4 sm:px-6 pt-[72px] pb-20 flex items-center">

        {/* BACKGROUND */}
        <div
          className="absolute inset-0 bg-center bg-cover bg-no-repeat
                     opacity-[0.12] pointer-events-none"
          style={{ backgroundImage: `url(${aiBg})` }}
        />

        {/* CONTENT */}
        <div className="relative z-10 max-w-7xl mx-auto w-full
                        grid grid-cols-1 md:grid-cols-2
                        gap-12 items-center">

          {/* TEXT */}
          <div className="text-center md:text-left">
            <div className="min-h-[160px] md:min-h-[210px]">
              <h1 className="text-2xl sm:text-3xl md:text-6xl font-extrabold">
                <span key={textIndex} className="block type-erase text-cyan-400">
                  {texts[textIndex]}
                </span>
                <span className="block text-cyan-300 mt-2">
                  with GeminiChatx
                </span>
              </h1>
            </div>

            <p className="mt-6 text-gray-300 text-sm sm:text-base
                          max-w-md md:max-w-lg mx-auto md:mx-0">
              GeminiChatx is an AI-powered chatbot platform built for
              human-like conversations, automation, and 24/7 customer support.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
              <Button
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg rounded-full w-full sm:w-auto font-bold"
                onClick={() => {
                  setAuthState({ step: "signup" });
                  setIsAuthModalOpen(true);
                }}
              >
                Sign Up Now
              </Button>
              <Button
                className="bg-transparent border border-blue-500 text-blue-400 hover:bg-blue-500/10 px-8 py-4 text-lg rounded-full w-full sm:w-auto font-bold"
                onClick={() => {
                  setAuthState({ step: "login" });
                  setIsAuthModalOpen(true);
                }}
              >
                Login
              </Button>
            </div>
          </div>

          {/* ROBOT */}
          <div className="flex justify-center">
            <div className="relative w-[220px] sm:w-[260px] md:w-[420px]">

              {/* CHAT BUBBLE */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2
                              md:left-auto md:-left-12 md:translate-x-0
                              bg-cyan-200 text-black px-4 py-2 rounded-full
                              font-semibold shadow-md h-8 flex items-center">
                <span key={bubbleIndex} className="type-erase text-xs sm:text-sm">
                  {bubbleTexts[bubbleIndex]}
                </span>
              </div>

              {/* FOOTER LIGHT */}
              <div className="robot-footer-glow"></div>

              {/* ROBOT IMAGE */}
              <img
                src={userImg}
                alt="GeminiChatx Robot"
                className="w-full robot robot-right-light"
              />
            </div>
          </div>
        </div>

        {/* MARQUEE */}
        <div className="absolute bottom-6 w-full overflow-hidden z-10">
          <div className="flex animate-marquee whitespace-nowrap">
            {[
              "GEMINICHATX",
              "AI CHATBOT",
              "SMART AUTOMATION",
              "VOICE BOT",
              "WHATSAPP AI",
            ].map((word, i) => (
              <span
                key={i}
                className="mx-6 text-cyan-300 uppercase
                           font-bold text-xs sm:text-sm md:text-xl"
              >
                {word}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
