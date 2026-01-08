import React from "react";
import worldMap from "../icons/map/mapImg2.png";

/* 🌍 WORLDWIDE LANGUAGE COVERAGE (ALL REGIONS) */
const languages = [
  /* 🇺🇸 North America */
  { name: "English", top: "36%", left: "26%" },
  { name: "Spanish", top: "42%", left: "25%" },
  { name: "French", top: "32%", left: "29%" },

  /* 🇲🇽 Central America */
  { name: "Spanish", top: "48%", left: "27%" },

  /* 🇧🇷 South America */
  { name: "Portuguese", top: "58%", left: "32%" },
  { name: "Spanish", top: "55%", left: "30%" },

  /* 🇬🇧🇫🇷🇩🇪 Europe */
  { name: "English", top: "30%", left: "42%" },
  { name: "French", top: "33%", left: "44%" },
  { name: "German", top: "31%", left: "46%" },
  { name: "Italian", top: "35%", left: "47%" },
  { name: "Spanish", top: "36%", left: "43%" },
  { name: "Russian", top: "28%", left: "52%" },

  /* 🌍 Africa */
  { name: "Arabic", top: "42%", left: "50%" },
  { name: "Swahili", top: "55%", left: "50%" },
  { name: "French", top: "48%", left: "47%" },
  { name: "English", top: "52%", left: "48%" },

  /* 🕌 Middle East */
  { name: "Arabic", top: "40%", left: "55%" },
  { name: "Hebrew", top: "38%", left: "56%" },
  { name: "Persian", top: "41%", left: "57%" },

  /* 🇮🇳 India */
  { name: "Hindi", top: "48%", left: "60%" },
  { name: "Bengali", top: "50%", left: "63%" },
  { name: "Tamil", top: "55%", left: "61%" },
  { name: "Telugu", top: "52%", left: "62%" },
  { name: "Marathi", top: "49%", left: "59%" },
  { name: "Urdu", top: "47%", left: "58%" },

  /* 🌏 East Asia */
  { name: "Chinese", top: "40%", left: "68%" },
  { name: "Japanese", top: "38%", left: "72%" },
  { name: "Korean", top: "39%", left: "70%" },

  /* 🌏 Southeast Asia */
  { name: "Thai", top: "52%", left: "67%" },
  { name: "Vietnamese", top: "50%", left: "66%" },
  { name: "Indonesian", top: "58%", left: "69%" },
  { name: "Malay", top: "56%", left: "68%" },
  { name: "Filipino", top: "49%", left: "71%" },

  /* 🇷🇺 North Asia */
  { name: "Russian", top: "25%", left: "60%" },

  /* 🇦🇺 Australia */
  { name: "English", top: "65%", left: "75%" },
];

/* 🌐 COMPONENT */
const WorldLanguageMap = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden">

      {/* 🌍 MAP */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${worldMap})` }}
      />

      {/* 🌑 DARK OVERLAY */}
      <div className="absolute inset-0 bg-[#050b1a]/80" />

      {/* 🌐 MULTILANGUAGE BADGE */}
      <div className="absolute top-6 right-6 z-50">
        <div className="
          px-5 py-2 rounded-full
          bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600
          text-white font-bold text-sm md:text-base
          shadow-[0_0_30px_rgba(0,200,255,0.9)]
          animate-pulse
        ">
          🌍 Multilanguage 
        </div>
      </div>

      {/* ✨ LANGUAGE POINTS */}
      <div className="absolute inset-0 z-20">
        {languages.map((lang, i) => (
          <div
            key={i}
            className="absolute"
            style={{ top: lang.top, left: lang.left }}
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-70" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_18px_#22d3ee]" />
            </span>

            <span className="
              absolute top-4 left-1/2 -translate-x-1/2
              text-[10px] md:text-xs text-cyan-200 whitespace-nowrap
            ">
              {lang.name}
            </span>
          </div>
        ))}
      </div>

      {/* 🔁 BOTTOM MARQUEE */}
      <div className="absolute bottom-6 w-full overflow-hidden z-40">
        <style>{`
          @keyframes marqueeMove {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            animation: marqueeMove 18s linear infinite;
          }
        `}</style>

        <div className="flex animate-marquee whitespace-nowrap items-center">
          {[
            "100+ COUNTRIES",
            "90+ LANGUAGES",
            "GLOBAL AI CHATBOT",
            "VOICE + WHATSAPP AI",
            "24×7 WORLD SUPPORT",
          ].map((text, i) => (
            <span
              key={i}
              className="
                mx-10 text-xl font-extrabold uppercase
                text-transparent bg-clip-text
                bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-500
                drop-shadow-[0_0_14px_rgba(0,200,255,0.8)]
              "
            >
              {text}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
};

export default WorldLanguageMap;
