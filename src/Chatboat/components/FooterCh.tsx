import React, { useEffect, useState } from "react";
import {
  Facebook,
  Instagram,
  Twitter,
  MapPin,
  PhoneCall,
} from "lucide-react";
import { FaPinterest } from "react-icons/fa";

import bg1 from "../icons/Ai/ai-bg2.jpg";
import bg2 from "../icons/Ai/ai-bg1.jpg";
import bg3 from "../icons/Ai/aibg8.jpg";
import bg4 from "../icons/Ai/ai-bg2.jpg";

import diamond from "../icons/artificial-intelligence-11761.gif";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const bgImages = [bg1, bg2, bg3, bg4];
  const [currentBg, setCurrentBg] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % bgImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer
      className="relative overflow-hidden pt-16 pb-12 text-gray-300 transition-all duration-1000"
      style={{
        backgroundImage: `url(${bgImages[currentBg]})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#020b1a] via-[#071a2f]/70 to-transparent z-0" />

      <div className="relative z-20 max-w-7xl mx-auto px-6 flex flex-col items-center gap-10">

        {/* BRAND */}
        <div className="bg-cyan-500/30 backdrop-blur-md rounded-3xl px-10 py-3 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            GeminiChatx.com
          </h2>
        </div>

        {/* SOCIAL + INFO */}
        <div className="w-full border-t border-white/20 pt-6 flex flex-col lg:flex-row gap-8 items-center justify-between">

          {/* SOCIAL */}
          <div className="flex flex-wrap items-center gap-5 justify-center lg:justify-start">
            <a href="#" className="flex items-center gap-2 hover:text-blue-400">
              <Facebook size={18} /> Facebook
            </a>
            <a href="#" className="flex items-center gap-2 hover:text-pink-400">
              <Instagram size={18} /> Instagram
            </a>
            <a href="#" className="flex items-center gap-2 hover:text-red-500">
              <FaPinterest /> Pinterest
            </a>
            <a href="#" className="flex items-center gap-2 hover:text-gray-200">
              <Twitter size={18} /> Twitter
            </a>
          </div>

          {/* INFO (RESPONSIVE) */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm md:text-base">

            {/* LOCATION */}
            <div className="flex items-center gap-2">
              <MapPin className="text-cyan-400" size={18} />
              <span>Noida, Gaur City Mall</span>
            </div>

            {/* PHONE */}
            <div className="flex items-center gap-2">
              <PhoneCall className="text-cyan-400" size={18} />
              <a href="tel:+916396239144" className="hover:text-cyan-300">
                +91 6396239144
              </a>
            </div>

            {/* LINKS */}
            <a href="/terms-and-conditions" className="hover:text-cyan-300">
              Terms & Conditions
            </a>

            <a href="/privacy-policy" className="hover:text-cyan-300">
              Privacy Policy
            </a>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="w-full h-[1px] bg-white/40"></div>

        {/* MARQUEE */}
        <div className="w-full overflow-hidden">
          <style>{`
            @keyframes marqueeMove {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee {
              animation: marqueeMove 22s linear infinite;
            }
          `}</style>

           <div className="flex animate-marquee whitespace-nowrap items-center">
             <span className="text-2xl md:text-3xl font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 drop-shadow-[0_0_12px_rgba(0,200,255,0.6)] mx-10">
               WhatsApp Chatbot⚡ &nbsp;&nbsp; Website Live Chat💬 &nbsp;&nbsp; Voice AI Agent🎙️ &nbsp;&nbsp; Smart Lead Capture📥 &nbsp;&nbsp; Context Memory🧠 &nbsp;&nbsp; Auto Follow-ups🔁 &nbsp;&nbsp; Conversation Analytics📊 &nbsp;&nbsp; Human Handoff🤝 &nbsp;&nbsp; AI Automation🚀 &nbsp;&nbsp;
                </span> 
                
                {/* Duplicate for seamless loop */} 
                <span className="text-2xl md:text-3xl font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 drop-shadow-[0_0_12px_rgba(0,200,255,0.6)] mx-10"> 
                  WhatsApp Chatbot⚡ &nbsp;&nbsp; Website Live Chat💬 &nbsp;&nbsp; Voice AI Agent🎙️ &nbsp;&nbsp; Smart Lead Capture📥 &nbsp;&nbsp; Context Memory🧠 &nbsp;&nbsp; Auto Follow-ups🔁 &nbsp;&nbsp; Conversation Analytics📊 &nbsp;&nbsp; Human Handoff🤝 &nbsp;&nbsp; AI Automation🚀 &nbsp;&nbsp; </span> 
                  </div>
                   
        </div>

        {/* GEMINI BANNER */}
        <div className="w-full flex flex-col items-center gap-4">
          <div className="flex items-center gap-6 flex-wrap justify-center">
            <h2 className="text-4xl md:text-6xl font-extrabold text-white">
              GEMINI AI
            </h2>

            <img
              src={diamond}
              alt="AI"
              className="w-28 h-28 md:w-40 md:h-40 animate-pulse"
            />

            <h2 className="text-4xl md:text-6xl font-extrabold text-white">
              CHATBOT
            </h2>
          </div>
        </div>

        {/* COPYRIGHT */}
        <p className="text-center text-xs opacity-70 mt-4">
          © {currentYear} Flourish Digital Pvt Limited — All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
