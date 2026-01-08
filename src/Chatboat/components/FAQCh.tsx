// src/pages/FAQ.tsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import gif from "../icons/qestionmark_image-removebg-preview.png";

// ✅ AI BACKGROUND
import aiBg from "../icons/Ai/aibg8.jpg"

const faqs = [
  {
    question: "What is this AI assistant?",
    answer:
      "It’s a smart chat-based assistant designed to help you automate daily tasks, generate content, and find answers instantly.",
  },
  {
    question: "Is my data private?",
    answer:
      "Yes, all your chats are secure and never shared. We use encrypted communication and privacy-first policies.",
  },
  {
    question: "Can I use it for business?",
    answer:
      "Absolutely. The AI can integrate with tools and automate workflows for teams and businesses of any size.",
  },
  {
    question: "Is there a mobile app?",
    answer:
      "A mobile version is in development! You can sign up for early access on our homepage.",
  },
  {
    question: "How accurate are the AI responses?",
    answer:
      "The assistant uses advanced language models for high accuracy, but it’s always learning and improving over time.",
  },
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="relative min-h-screen py-20  px-6 text-white overflow-hidden"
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
      <div className="relative z-10 max-w-6xl  mt-12 mx-auto">
        <div className="w-24 h-1 mx-auto mt-3 bg-gradient-to-r from-blue-500 to-teal-400 rounded-full"></div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center text-4xl md:text-5xl font-extrabold mb-3 flex items-center justify-center gap-3"
        >
          Frequently Asked{" "}
          <span className="text-blue-500 relative">
            Questions
            <motion.span
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 0.5, duration: 1 }}
              className="absolute left-0 -bottom-1 h-[3px] bg-blue-500 rounded-full"
            />
          </span>

          <img
            src={gif}
            alt="icon"
            className="w-10 h-10 md:w-12 md:h-12 object-contain"
          />
        </motion.h1>

        <p className="text-center text-gray-300 max-w-2xl mx-auto mt-2 mb-14 text-base">
          Everything you need to know about our AI automation system.
        </p>

        {/* FAQ Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              onClick={() => handleToggle(index)}
              className="relative p-[2px] rounded-xl cursor-pointer transition-all"
              whileHover={{
                scale: 1.04,
                boxShadow: "0px 0px 30px rgba(0,180,255,0.35)",
              }}
            >
              {/* Animated Border */}
              <motion.div
                className="absolute inset-0 rounded-xl opacity-0 pointer-events-none"
                animate={
                  openIndex === index
                    ? {
                        opacity: 1,
                        background: [
                          "linear-gradient(60deg,#00eaff,#0066ff)",
                          "linear-gradient(60deg,#00ffea,#338aff)",
                          "linear-gradient(60deg,#00ffc3,#00eaff)",
                        ],
                      }
                    : { opacity: 0 }
                }
                transition={{ repeat: Infinity, duration: 3 }}
              />

              {/* Card Content */}
              <motion.div
                className={`relative rounded-xl p-6 shadow-md backdrop-blur-xl transition-all duration-500
                ${
                  openIndex === index
                    ? "bg-[#0e2a3f]/95 shadow-blue-400/40"
                    : "bg-[#0a1d33]/85 shadow-black/10"
                }`}
                animate={
                  openIndex === index
                    ? { scale: 1.03, y: -6 }
                    : { scale: 1, y: 0 }
                }
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold tracking-wide">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={`w-6 h-6 text-blue-400 transition-transform duration-300 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </div>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.p
                      initial={{ opacity: 0, height: 0, y: -10 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -10 }}
                      transition={{ duration: 0.45 }}
                      className="mt-3 leading-relaxed text-sm text-gray-300"
                    >
                      {faq.answer}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
