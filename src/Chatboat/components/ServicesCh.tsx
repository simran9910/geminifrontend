import React from "react";
import {
  MessageCircle,
  Mic,
  Bot,
  BarChart3,
  Home,
  User,
  Languages,
} from "lucide-react";

import bgImage from "../icons/Ai/ai-bg3.jpg";

const Services: React.FC = () => {
  return (
    <section
      className="relative w-full pt-20 pb-40 overflow-hidden"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-[#050b1a]/90 z-0" />

      {/* CONTENT */}
      <div className="relative z-10 px-6">
        <div className="w-full text-white py-20">

          {/* Heading */}
          <h1 className="text-center text-4xl md:text-5xl font-extrabold mb-4">
            Our Services –{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 text-transparent bg-clip-text">
              GeminiChatX.com
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-center text-gray-300 max-w-3xl mx-auto mb-12">
            GeminiChatX.com by Flourish Digital Pvt Limited offers smart AI-powered
            chat solutions to enhance customer engagement.
          </p>

          <p className="text-center text-gray-400 max-w-4xl mx-auto mb-16">
            From WhatsApp chatbots to voice agents and AI automation, we help
            businesses communicate globally.
          </p>

          {/* SERVICES GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
            {[
              {
                icon: MessageCircle,
                title: "WhatsApp Chatbot",
                desc: "Automate WhatsApp conversations with instant 24/7 AI responses.",
              },
              {
                icon: MessageCircle,
                title: "Website Live Chat",
                desc: "Provide real-time website support using intelligent AI chat.",
              },
              {
                icon: Mic,
                title: "Voice Agent Chatbot",
                desc: "Smart voice bots to answer and guide customers automatically.",
              },
              {
                icon: Bot,
                title: "AI Chat Automation",
                desc: "Automate FAQs and repetitive workflows with AI.",
              },
              {
                icon: BarChart3,
                title: "Data-Driven Insights",
                desc: "Track, analyze and optimize conversations with insights.",
              },
               {
      icon: Languages,
      title: "Multi-Language Support",
      desc: "Engage global customers with AI chatbots supporting 90+ languages seamlessly.",
    },


            ].map((service, i) => {
              const Icon = service.icon;
              return (
                <div
                  key={i}
                  className="relative p-8 rounded-2xl shadow-lg hover:shadow-cyan-500/30 hover:-translate-y-2 transition-all duration-300"
                  style={{
                    backgroundImage: `url(${bgImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <div className="absolute inset-0 bg-[#082037]/80 rounded-2xl backdrop-blur-md"></div>

                  <div className="relative z-10 text-center">
                    <Icon className="w-14 h-14 text-cyan-400 mx-auto mb-5" />
                    <h3 className="text-xl font-bold text-white mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-300">{service.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 🔥 MOBILE BOTTOM NAV BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
        <div className="bg-[#050b1a]/95 border-t border-white/10 backdrop-blur-lg">
          <div className="flex justify-around items-center py-3 text-xs text-gray-300">

            <NavItem icon={Home} label="Home" />
            <NavItem icon={Bot} label="Services" />
            <NavItem icon={User} label="Profile" />
            <NavItem icon={Languages} label="Languages" />

          </div>
        </div>
      </div>
    </section>
  );
};

/* 🔹 NAV ITEM COMPONENT */
const NavItem = ({ icon: Icon, label }) => (
  <div className="flex flex-col items-center gap-1 text-gray-300 hover:text-cyan-400 transition">
    <Icon size={22} />
    <span className="text-[11px]">{label}</span>
  </div>
);

export default Services;
