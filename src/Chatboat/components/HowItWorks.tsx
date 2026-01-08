import React from "react";
import { motion } from "framer-motion";
import { Brain, MessageSquare, Zap, CheckCircle } from "lucide-react";

// Images
import gif2 from "../icons/qestionmark_image-removebg-preview.png";
import scan from "../icons/feature/scan.png";
import security from "../icons/feature/security.png";
import aiBg4 from "../icons/Ai/aibg1.webp"; // ✅ AI Background

const steps = [
  {
    icon: Brain,
    title: "Ask Anything",
    desc: "Simply type or speak your question — from daily tasks to deep research queries.",
  },
  {
    icon: MessageSquare,
    title: "AI Understands You",
    desc: "Our advanced language model interprets your intent and context instantly.",
  },
  {
    icon: Zap,
    title: "Instant Smart Answers",
    desc: "Get responses, recommendations, and summaries crafted for your needs.",
  },
  {
    icon: CheckCircle,
    title: "Learn & Automate",
    desc: "Save time by automating workflows and learning new insights effortlessly.",
  },
];

const HowItWorks: React.FC = () => {
  return (
    <section
      id="how-it-works"
      className="relative py-20 px-6 bg-[#050b1a]  text-white overflow-hidden"
    >
      {/* 🔥 AI Background Image */}
      <div
        className="absolute inset-0 z-0 bg-center bg-no-repeat bg-cover opacity-[0.12]"
        style={{ backgroundImage: `url(${aiBg4})` }}
      />

      {/* Subtle gradient overlay for depth */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-blue-500/10" />

      {/* Decorative background assets */}
      <img
        src={scan}
        alt="scan background"
        className="absolute top-0 left-1/2 -translate-x-1/2 opacity-[0.05] w-[80%] pointer-events-none z-0"
      />
      <img
        src={security}
        alt="security decoration"
        className="absolute bottom-0 right-0 w-32 opacity-[0.08] pointer-events-none z-0"
      />

      {/* CONTENT */}
      <div className="relative mt-20 z-10">
        {/* Heading */}
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold flex items-center gap-3">
              How It{" "}
              <span className="text-cyan-400 relative inline-block">
                Works
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="absolute left-0 -bottom-1 h-[4px] bg-cyan-500"
                />
              </span>
              <img
                src={gif2}
                alt="icon"
                className="w-14 h-14 object-contain inline-block opacity-90"
              />
            </h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mx-auto max-w-2xl text-lg text-gray-400"
          >
            Explore how our intelligent assistant makes everything simpler.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {steps.map((step, i) => {
            const Icon = step.icon;

            const glowColor =
              i === 0
                ? "text-cyan-400 drop-shadow-[0_0_10px_rgba(0,255,255,0.6)]"
                : i === 1
                ? "text-green-400 drop-shadow-[0_0_10px_rgba(0,255,150,0.6)]"
                : i === 2
                ? "text-yellow-400 drop-shadow-[0_0_10px_rgba(255,255,0,0.5)]"
                : "text-purple-400 drop-shadow-[0_0_10px_rgba(190,0,255,0.6)]";

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                whileHover={{
                  scale: 1.06,
                  boxShadow: "0px 0px 25px rgba(0, 200, 255, 0.35)",
                }}
                className="
                  rounded-2xl p-8
                  bg-gradient-to-b from-[#0b1224] to-[#050b1a]
                  border border-white/5
                  backdrop-blur-xl
                  cursor-pointer
                  transition-all duration-300
                "
              >
                <Icon className={`w-12 h-12 mx-auto mb-4 ${glowColor}`} />
                <h3 className="text-xl font-semibold text-center mb-3 text-gray-100">
                  {step.title}
                </h3>
                <p className="text-center text-sm text-gray-400">
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
