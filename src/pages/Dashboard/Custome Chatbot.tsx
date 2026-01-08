import React, { useState } from "react";
import PhoneInput from "react-phone-input-2";
import DatePicker from "react-datepicker";
import {
  Plus,
  Trash2,
  Calendar,
  Clock,
  Mail,
  User,
  Briefcase,
  Send,
  CheckCircle,
  X,
  ChevronRight
} from "lucide-react";
import "react-phone-input-2/lib/style.css";
import "react-datepicker/dist/react-datepicker.css";

const ContactUsChatbot: React.FC = () => {
  const [businessName, setBusinessName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [altPhones, setAltPhones] = useState<string[]>([]);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const timeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
  ];

  const handleAddAltPhone = () => setAltPhones([...altPhones, ""]);
  const handleAltPhoneChange = (index: number, value: string) => {
    const updated = [...altPhones];
    updated[index] = value;
    setAltPhones(updated);
  };
  const handleDeleteAltPhone = (i: number) =>
    setAltPhones(altPhones.filter((_, index) => index !== i));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) {
      alert("Please select both a date and a time slot.");
      return;
    }

    setShowPopup(true);
    setTimeout(() => {
      setShowPopup(false);
      // Reset form
      setBusinessName("");
      setFirstName("");
      setLastName("");
      setPhone("");
      setAltPhones([]);
      setEmail("");
      setSelectedDate(null);
      setSelectedTime(null);
      setMessage("");
    }, 3000);
  };

  const formattedDate = selectedDate ? selectedDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : "";

  return (
    <div className="min-h-screen w-full p-6 md:p-10 bg-gradient-to-br from-gray-100 via-white to-gray-200 dark:from-[#0d1117] dark:via-[#0c0f14] dark:to-[#080a0e] transition-all duration-500">

      {/* Header */}
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold mb-4 bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-transparent bg-clip-text">
          Contact Us
        </h1>
        <p className="text-gray-700 dark:text-gray-400">Reach out to us and book your consultation slot</p>
      </header>

      {/* Main Form */}
      <main className="max-w-4xl mx-auto">
        <div className="bg-white/85 dark:bg-white/10 backdrop-blur-xl border border-gray-200 dark:border-gray-700 rounded-3xl p-8 shadow-2xl transition-all duration-500">
          <form onSubmit={handleSubmit} className="space-y-8">

            {/* Business Info Section */}
            <Section title="Business Details" icon={<Briefcase className="text-indigo-500" />}>
              <div className="space-y-4">
                <FormInput
                  label="Business Name"
                  placeholder="e.g., Acme Corp"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  icon={<Briefcase size={18} />}
                />
              </div>
            </Section>

            {/* Personal Info Section */}
            <Section title="Personal Information" icon={<User className="text-blue-500" />}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormInput
                  label="First Name"
                  placeholder="John"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  icon={<User size={18} />}
                />
                <FormInput
                  label="Last Name"
                  placeholder="Doe"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  icon={<User size={18} />}
                />
              </div>
              <div className="mt-6">
                <FormInput
                  label="Email ID"
                  placeholder="john.doe@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  icon={<Mail size={18} />}
                />
              </div>
            </Section>

            {/* Contact Section */}
            <Section title="Contact Numbers" icon={<Smartphone size={18} className="text-purple-500" />}>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Primary Mobile Number</label>
                  <PhoneNumberInput phone={phone} setPhone={setPhone} />
                </div>

                {/* Alt Numbers */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Alternative Numbers</label>
                    <button
                      type="button"
                      onClick={handleAddAltPhone}
                      className="flex items-center gap-1 text-sm text-indigo-500 hover:text-indigo-400 transition-colors font-semibold"
                    >
                      <Plus size={16} /> Add More
                    </button>
                  </div>
                  <div className="space-y-3">
                    {altPhones.map((num, index) => (
                      <div key={index} className="flex items-center gap-3 animate-in fade-in slide-in-from-left-2">
                        <div className="flex-1">
                          <PhoneNumberInput
                            phone={num}
                            setPhone={(value: string) => handleAltPhoneChange(index, value)}
                          />
                        </div>
                        <button
                          onClick={() => handleDeleteAltPhone(index)}
                          type="button"
                          className="p-3 bg-red-50 dark:bg-red-900/20 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Section>

            {/* Slot Selection Section */}
            <Section title="Book a Slot" icon={<Calendar className="text-green-500" />}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Date Picker */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <Calendar size={16} /> Select Date
                  </label>
                  <div className="p-2 bg-white/50 dark:bg-gray-900/50 rounded-2xl border border-gray-200 dark:border-gray-700">
                    <DatePicker
                      selected={selectedDate}
                      onChange={(date) => { setSelectedDate(date); setSelectedTime(null); }}
                      inline
                      minDate={new Date()}
                      calendarClassName="!border-none !font-sans !bg-transparent dark:!text-white"
                    />
                  </div>
                </div>

                {/* Time Selection */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <Clock size={16} /> Select Time {selectedDate && `(for ${formattedDate})`}
                  </label>
                  {!selectedDate ? (
                    <div className="h-full min-h-[200px] flex items-center justify-center border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl text-gray-400 text-sm p-8 text-center">
                      Please pick a date first to see available slots
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-2 p-1">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={`p-3 text-sm font-medium rounded-xl border transition-all duration-300 ${selectedTime === slot
                            ? "bg-indigo-600 border-indigo-600 text-white shadow-lg scale-105"
                            : "bg-white/50 dark:bg-white/5 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-indigo-400"
                            }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  )}
                  {selectedTime && (
                    <div className="mt-4 p-4 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-sm flex items-center gap-2 animate-in zip-in">
                      <CheckCircle size={14} /> Confirmed: {formattedDate} at {selectedTime}
                    </div>
                  )}
                </div>
              </div>
            </Section>

            {/* Message Section */}
            <Section title="Additional Message" icon={<Send className="text-fuchsia-500" />}>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help you?"
                rows={4}
                className="w-full p-4 rounded-xl shadow-sm outline-none resize-none bg-white/90 dark:bg-[#0f131a] border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-400 transition-all font-medium"
              />
            </Section>

            <button
              type="submit"
              className="w-full py-5 rounded-2xl font-bold text-white bg-gradient-to-r from-indigo-600 to-fuchsia-600 shadow-xl hover:shadow-indigo-500/20 hover:scale-[1.01] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              Send Message <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </main>

      {/* Success Overlay */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4 animate-in fade-in transition-all">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md"></div>
          <div className="relative bg-white dark:bg-gray-800 rounded-3xl p-10 shadow-2xl text-center max-w-sm w-full border border-gray-200 dark:border-gray-700 scale-in animate-in slide-in-from-bottom-10">
            <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} />
            </div>
            <h3 className="text-2xl font-bold mb-2 dark:text-white">Message Sent!</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-8 text-sm">Thank you for reaching out. We'll get back to you shortly.</p>
            <button
              onClick={() => setShowPopup(false)}
              className="w-full py-3 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-white font-semibold hover:bg-gray-200 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/* --- UI COMPONENTS --- */

const Section = ({ title, icon, children }: { title: string, icon: React.ReactNode, children: React.ReactNode }) => (
  <div className="space-y-4">
    <div className="flex items-center gap-3 border-b border-gray-100 dark:border-gray-800 pb-2">
      <div className="p-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-gray-900 dark:text-white">{title}</h3>
    </div>
    <div className="pl-0 md:pl-2">
      {children}
    </div>
  </div>
);

const FormInput = ({ label, placeholder, value, onChange, icon }: any) => (
  <div className="space-y-2">
    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
    <div className="relative group">
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-500 transition-colors">
        {icon}
      </div>
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full p-4 pl-12 rounded-xl shadow-sm outline-none bg-white/90 dark:bg-[#0f131a] border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-400 transition-all font-semibold placeholder:text-gray-400 placeholder:font-normal"
      />
    </div>
  </div>
);

const PhoneNumberInput = ({ phone, setPhone }: any) => (
  <PhoneInput
    country={"in"}
    value={phone}
    onChange={setPhone}
    enableSearch={true}
    containerClass="!w-full"
    inputClass="!w-full !h-14 !rounded-xl !pl-14 !bg-white/90 !text-gray-900 dark:!text-white !border !border-gray-300 dark:!border-gray-700 focus:!ring-2 focus:!ring-indigo-400 !outline-none !font-semibold"
    buttonClass="!h-14 !rounded-l-xl !bg-white/90 !border !border-gray-300 dark:!bg-[#1a1d23] dark:!border-gray-700"
    dropdownClass="!bg-white !text-black dark:!bg-[#0f131a] dark:!text-white !border !border-gray-300 dark:!border-gray-700 !rounded-xl !shadow-xl"
  />
);

const Smartphone = ({ size, className }: { size?: number, className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size || 24}
    height={size || 24}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
    <path d="M12 18h.01" />
  </svg>
);

export default ContactUsChatbot;
