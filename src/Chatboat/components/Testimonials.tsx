import React, { useState, useEffect, useRef } from "react";
import author1 from "../icons/avatar/author_01.png";
import author2 from "../icons/avatar/author_02.png";
import author3 from "../icons/avatar/author_03.png";
import logo from "../icons/animated-gif03.gif";
import bg from "../icons/Ai/aibg2.webp";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function TestimonialsSection() {
  const cards = [
    {
      img: author1,
      quote:
        "geminichatx.com now automates over 70% of our customer queries, saving hours of manual work daily. It’s improved both our response time and overall customer satisfaction.",
      name: "Priya Ramirez",
      role: "Manager – SwiftLogix",
    },
    {
      img: author2,
      quote:
        "geminichatx.com powerful analytics give us deep insights into customer needs. We’ve optimized our chatbot flows and seen noticeable growth in conversions.",
      name: "Miguel Torres",
      role: "Director – Finexa Capital",
    },
    {
      img: author3,
      quote:
        "geminichatx.com automates our workflows and saves massive time. It helps us deliver faster customer support and scale operations effortlessly.",
      name: "Arjun Mehta",
      role: "Founder – NovaHub",
    },

       {
      img: author2,
      quote:
        "geminichatx.com powerful analytics give us deep insights into customer needs. We’ve optimized our chatbot flows and seen noticeable growth in conversions.",
      name: "Miguel Torres",
      role: "Director – Finexa Capital",
    },
        {
      img: author3,
      quote:
        "geminichatx.com automates our workflows and saves massive time. It helps us deliver faster customer support and scale operations effortlessly.",
      name: "Arjun Mehta",
      role: "Founder – NovaHub",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const total = cards.length;

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(interval);
  }, [total]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  return (
    <div
      className="w-full min-h-screen  text-white py-20 px-6 bg-cover bg-center bg-no-repeat relative overflow-hidden"
      style={{ backgroundImage: `url(${bg})` }}
    >
      {/* DARK OVERLAY */}
      <div className="absolute inset-0  bg-[#03152b]/80 backdrop-blur-sm"></div>

      {/* HEADING */}
      <div className="relative z-10  mt-18 text-center mb-12">
        <p className="uppercase tracking-[0.3em] text-cyan-300 text-sm">
          Testimonials
        </p>

        <div className="inline-block relative">
          <h2
            className="text-4xl md:text-6xl font-extrabold flex items-center justify-center gap-4 
              bg-gradient-to-r from-cyan-300 via-white to-purple-300 bg-clip-text text-transparent"
          >
            Hear from our
            <img src={logo} alt="logo" className="w-12 h-12 md:w-16 md:h-16" />
            happy customers
          </h2>

          <span className="absolute left-1/2 -bottom-3 w-3/4 h-[3px] bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full -translate-x-1/2"></span>
        </div>
      </div>

      {/* SLIDER */}
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-2 rounded-full z-20"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-2 rounded-full z-20"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>

        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / 3)}%)`,
              width: `${cards.length * (100 / 3)}%`,
            }}
          >
            {cards.map((card, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-1/3 p-4"
              >
                <div className="flex flex-col items-center gap-4 bg-[#0a1d35]/60 backdrop-blur-2xl p-6 rounded-3xl border border-white/10 shadow-xl">
                  <img
                    src={card.img}
                    alt={card.name}
                    className="w-32 h-40 object-cover rounded-2xl shadow-lg"
                  />
                  <p className="text-sm md:text-base leading-relaxed opacity-90 mb-2 text-gray-200">
                    “{card.quote}”
                  </p>
                  <p className="font-semibold text-white">{card.name}</p>
                  <p className="text-sm text-gray-300">{card.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
