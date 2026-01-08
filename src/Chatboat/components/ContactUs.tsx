import React, { useState } from "react";
import img1 from "../icons/offices/Delhi/5.jpeg";
import img2 from "../icons/offices/Ghaziabad Office/gaziabad3.jpeg";
import img3 from "../icons/offices/Meerut Office/meeruir1.jpeg";
import img4 from "../icons/offices/Noida Office/noida office.png";
import img5 from "../icons/offices/Gajraula/ga3.jpeg";
import img6 from "../icons/offices/Bangalore Office/1.jpeg";
import phoneimg from "../icons/pnoneimg.png";
import aiBg1 from "../icons/Ai/ai-4.jpg";

import "react-phone-input-2/lib/style.css";
import PhoneInput from "react-phone-input-2";

const ContactSection = () => {
  const [value, setValue] = useState("");

  const offices = [
    { name: "Delhi", phone: "+91 6396239144", email: "info@flourishdigital.in", img: img1 },
    { name: "Ghaziabad", phone: "+91 6396239144", email: "info@flourishdigital.in", img: img2 },
    { name: "Meerut", phone: "+91 6396239144", email: "info@flourishdigital.in", img: img3 },
    { name: "Noida", phone: "+91 6396239144", email: "info@flourishdigital.in", img: img4 },
    { name: "Gajraula", phone: "+91 6396239144", email: "info@flourishdigital.in", img: img5 },
    { name: "Bangalore", phone: "+91 6396239144", email: "info@flourishdigital.in", img: img6 },
  ];

  return (
    <section
      className="relative w-full pt-20 pb-32 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${aiBg1})` }}
    >
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-[#050b1a]/80 z-0" />

      {/* CONTENT */}
      <div className="relative z-10">
        {/* CONTACT FORM + IMAGE */}
        <div className="max-w-6xl mx-auto px-6 mb-24 mt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-16">
          
          {/* FORM */}
          <div className="bg-[#12182b]/90 p-8 rounded-2xl shadow-xl border border-gray-700/40 w-full max-w-lg backdrop-blur-md">
            <h1 className="text-4xl font-bold text-[#3B82F6] text-center mb-10 border-b-4 border-[#3B82F6] pb-3">
              Contact Us
            </h1>

            <form className="space-y-6">
              <div>
                <label className="text-gray-200 text-sm font-semibold">Your Name</label>
                <input className="w-full p-3 rounded-lg bg-[#0c1222] text-white border border-gray-700 focus:ring-2 focus:ring-blue-600 outline-none" />
              </div>

              <div>
                <label className="text-gray-200 text-sm font-semibold">Email Address</label>
                <input className="w-full p-3 rounded-lg bg-[#0c1222] text-white border border-gray-700 focus:ring-2 focus:ring-blue-600 outline-none" />
              </div>

              <div>
                <label className="text-gray-200 text-sm font-semibold">Mobile Number</label>
                <PhoneInput
                  country="in"
                  enableSearch
                  value={value}
                  onChange={setValue}
                  containerClass="!w-full"
                  inputClass="!w-full !p-3 !rounded-lg !bg-[#0c1222] !text-white !border !border-gray-700"
                />
              </div>

              <div>
                <label className="text-gray-200 text-sm font-semibold">Message</label>
                <textarea className="w-full p-3 rounded-lg bg-[#0c1222] text-white border border-gray-700 h-32" />
              </div>

              <button className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg">
                Send Message
              </button>
            </form>
          </div>

          {/* PHONE IMAGE */}
          <div className="hidden md:flex w-1/2 justify-center">
            <img src={phoneimg} alt="Phone" className="max-w-md drop-shadow-2xl" />
          </div>
        </div>

        {/* OFFICES */}
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-extrabold text-center text-white mb-4">
            Our Offices
          </h2>
          <p className="text-center text-gray-300 mb-12">
            Find us at these locations across India.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {offices.map((office, i) => (
              <div
                key={i}
                className="bg-[#12182b]/90 rounded-2xl overflow-hidden shadow-xl border border-gray-700/40 backdrop-blur-md hover:-translate-y-2 transition"
              >
                <img src={office.img} className="h-60 w-full object-cover" />
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-white">{office.name}</h3>
                  <p className="text-gray-300">📞 {office.phone}</p>
                  <p className="text-gray-300 mb-4">✉️ {office.email}</p>
                  <button className="px-6 py-2 bg-blue-600 text-white rounded-lg">
                    VIEW LOCATION
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
