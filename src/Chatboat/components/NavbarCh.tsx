import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import HeroCh from "./HeroCh";
import FeaturesCh from "./FeaturesCh";
import FAQCh from "./FAQCh";
import FooterCh from "./FooterCh";
import HowItWorksCh from "./HowItWorks";
import ContactUs from "./ContactUs";
import Button from "@/components/ui/button/Button";
import { authService } from "@/services/authService";
import { useAuth } from "@/context/AuthContext";

import "react-phone-input-2/lib/style.css";
import PhoneInput from "react-phone-input-2";

import Sliderimages from "./Sliderimages";
import Computer from "./computer";
import Gemini from "./Gemini";
import PricingCh from "./PricingCh";
import TestimonialsCh from "./Testimonials";
// import React = require("react");
// import React = require("react");

interface AuthState {
  step: "login" | "signup" | "forgot" | "otp" | "reset";
  username?: string;
  mobile?: string;
  email: string;
  password: string;
  confirmPassword?: string;
  otp?: string;
  newPassword?: string;
  confirmNewPassword?: string;
  sessionToken?: string; // Added session token
}

const NavbarCh: React.FC = () => {
  console.log("NavbarCh Component Loaded - v2 (Payload Fix)");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [value, setValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { isAuthenticated, login, logout, user } = useAuth(); // Get auth state and methods

  const [authState, setAuthState] = useState<AuthState>({
    step: "login",
    email: "",
    password: "",
  });

  // Always dark mode
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      const sections = ["home", "features", "pricing", "how-it-works", "faq", "contact"];
      let current = "";
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) current = id;
        }
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [

    { id: "home", label: "Home" },
    { id: "features", label: "Features", link: "/features" },
    { id: "pricing", label: "Pricing ", link: "/pricing" },

    { id: "how-it-works", label: "How it works", link: "/how-it-works" },
    { id: "services", label: "Services", link: "/services" },

    { id: "faq", label: "FAQ", link: "/faq" },
    { id: "testimonials", label: "Testimonials", link: "testimonials " },

    { id: "contact", label: "Contact Us", link: "/contact" },
  ];

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  // Helper to resend OTP
  const resendOTP = async () => {
    if (!authState.email) return;
    setIsLoading(true);
    try {
      const response = await authService.forgotPassword(authState.email);
      // Assuming response contains the new token as well
      const token = response.session_token || response.token;
      if (token) {
        setAuthState(prev => ({ ...prev, sessionToken: token }));
      }
      alert(`OTP resent to ${authState.email}`);
    } catch (error: any) {
      alert(error.message || "Failed to resend OTP");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAuthSubmit = async () => {
    setIsLoading(true);
    try {
      switch (authState.step) {
        case "login":
          if (!authState.email || !authState.password) {
            alert("Please fill all fields!");
            setIsLoading(false);
            return;
          }
          const loginResponse = await authService.login({
            email: authState.email,
            password: authState.password,
          });
          login(loginResponse); // Update global context
          alert(`Logged in successfully`);
          setIsAuthModalOpen(false);
          navigate("/admin"); // Redirect to /admin
          break;

        case "signup":
          if (
            !authState.username ||
            !value || // Phone number from 'value' state
            !authState.email ||
            !authState.password ||
            !authState.confirmPassword
          ) {
            alert("Please fill all fields!");
            setIsLoading(false);
            return;
          }
          // Validation: Username (no special chars)
          const usernameRegex = /^[a-zA-Z0-9_]+$/;
          if (!usernameRegex.test(authState.username)) {
            alert("Username should contain only letters, numbers and underscores.");
            setIsLoading(false);
            return;
          }
          // Validation: Password > 8 chars
          if (authState.password.length <= 8) {
            alert("Password must be greater than 8 characters.");
            setIsLoading(false);
            return;
          }

          if (authState.password !== authState.confirmPassword) {
            alert("Passwords do not match!");
            setIsLoading(false);
            return;
          }

          await authService.signup({
            username: authState.username,
            mobile_number: `+${value}`, // Ensure + prefix is handled
            email: authState.email,
            password: authState.password,
          });

          alert("Account created successfully! Please login.");
          setAuthState({ step: "login", email: "", password: "" });
          break;

        case "forgot":
          if (!authState.email) {
            alert("Enter your email!");
            setIsLoading(false);
            return;
          }
          const forgotResponse = await authService.forgotPassword(authState.email);
          // Capture session token
          const token = forgotResponse.session_token || forgotResponse.token;
          if (!token) {
            console.warn("No session token received in forgot password response:", forgotResponse);
          }

          alert(`OTP sent to ${authState.email}`);
          setAuthState({ ...authState, step: "otp", sessionToken: token });
          break;

        case "otp":
          if (!authState.otp) {
            alert("Enter OTP!");
            setIsLoading(false);
            return;
          }
          if (!authState.sessionToken) {
            alert("Session expired. Please request OTP again.");
            setAuthState({ ...authState, step: "forgot" });
            setIsLoading(false);
            return;
          }
          await authService.verifyOtp(authState.email, authState.otp, authState.sessionToken);
          alert("OTP verified! Proceed to reset password.");
          setAuthState({ ...authState, step: "reset" });
          break;

        case "reset":
          if (!authState.newPassword || !authState.confirmNewPassword) {
            alert("Fill all fields!");
            setIsLoading(false);
            return;
          }
          if (authState.newPassword !== authState.confirmNewPassword) {
            alert("Passwords do not match!");
            setIsLoading(false);
            return;
          }
          if (!authState.sessionToken) {
            alert("Session expired. Please request OTP again.");
            setAuthState({ ...authState, step: "forgot" });
            setIsLoading(false);
            return;
          }
          await authService.resetPassword(authState.newPassword, authState.email, authState.sessionToken);
          alert("Password reset successful! You can now login.");
          setAuthState({ step: "login", email: "", password: "" });
          break;
      }
    } catch (error: any) {
      console.error(error);
      alert(`Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* NAVBAR */}
      {/* <nav
  className={`fixed top-4 left-1/2 -translate-x-1/2 w-[95%] 
    rounded-full backdrop-blur-xl border border-white/10
    z-50 transition-all duration-300 
    ${isScrolled ? "bg-gray-900/100 shadow-lg py-3" : "bg-gray-900/100 py-5"}`}

> */}
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 w-[95%] 
    rounded-full border border-gray-800
    z-50 transition-all duration-300
    ${isScrolled ? "bg-gray-900 shadow-lg py-3" : "bg-gray-900 py-5"}`}
        style={{ backgroundColor: "#0b0f1a" }} // Ensures a solid dark color
      >


        <div className="container mx-auto px-4 flex justify-between items-center">
          <Link
            to="/"
            className="text-3xl font-extrabold tracking-wide text-transparent bg-clip-text 
            bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500
            drop-shadow-[0_0_12px_rgba(0,200,255,0.6)]"
          >
            GeminiChatx
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center space-x-6">
            {menuItems.map((item) => (
              <button
                key={item.id}
                className={`text-sm font-medium transition ${activeSection === item.id ? "text-blue-500" : "text-gray-300"
                  }`}
                onClick={() => {
                  if (item.link) {
                    window.location.href = item.link;
                  } else {
                    document.getElementById(item.id)?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }
                }}
              >
                {item.label}
              </button>
            ))}
          </ul>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {!isAuthenticated && (
              <Button
                className="bg-green-600 hover:bg-green-700 text-white"
                onClick={() => setIsAuthModalOpen(true)}
              >
                Login / Sign Up
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          {/* MOBILE RIGHT ACTIONS */}
          <div className="md:hidden flex items-center gap-2">
            {/* LOGIN / SIGNUP (ALWAYS VISIBLE) */}
            {!isAuthenticated && (
              <Button
                className="bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-1"
                onClick={() => setIsAuthModalOpen(true)}
              >
                Login / Sign Up
              </Button>
            )}

            {/* MENU ICON */}
            <button
              className="p-2 text-cyan-400"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden fixed left-0 top-[80px] w-full transition-all duration-300 ${isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
            } bg-gray-900 shadow-xl`}
        >
          <ul className="flex flex-col space-y-4 px-6 py-6">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleScrollToSection(item.id)}
                  className="w-full text-left px-4 py-3 rounded-md hover:bg-green-700/30"
                >
                  {item.label}
                </button>
              </li>
            ))}

            <div className="flex justify-end pt-4">
              {!isAuthenticated && (
                <Button
                  className="bg-green-600 hover:bg-green-700 text-white text-sm"
                  onClick={() => setIsAuthModalOpen(true)}
                >
                  Login / Sign Up
                </Button>
              )}
            </div>
          </ul>
        </div>
      </nav>

      {/* AUTH MODAL */}
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div
            className="rounded-2xl shadow-2xl w-full max-w-md p-6 relative overflow-y-auto max-h-[90vh] 
            bg-gray-900 text-white border border-[#00FFC6]/20"
          >
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 text-gray-300 hover:text-white"
              onClick={() => setIsAuthModalOpen(false)}
            >
              <X size={24} />
            </button>

            {/* Modal Title */}
            <h2 className="text-3xl font-bold text-center mb-6 text-[#00FFC6]">
              {authState.step === "login" && "LOGIN"}
              {authState.step === "signup" && "SIGN UP"}
              {authState.step === "forgot" && "FORGOT PASSWORD"}
              {authState.step === "otp" && "ENTER OTP"}
              {authState.step === "reset" && "RESET PASSWORD"}
            </h2>

            <div className="flex flex-col gap-3">
              {/* LOGIN */}
              {authState.step === "login" && (
                <>
                  <input
                    type="email"
                    placeholder="Email"
                    value={authState.email}
                    onChange={(e) =>
                      setAuthState({ ...authState, email: e.target.value })
                    }
                    className="w-full p-3 rounded-xl border bg-gray-800 text-white border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <input
                    type="password"
                    placeholder="Password"
                    value={authState.password}
                    onChange={(e) =>
                      setAuthState({ ...authState, password: e.target.value })
                    }
                    className="w-full p-3 rounded-xl border bg-gray-800 text-white border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <button
                    onClick={() =>
                      setAuthState({ ...authState, step: "forgot" })
                    }
                    className="text-sm text-green-400 hover:underline mx-auto block"
                  >
                    Forgot password?
                  </button>
                </>
              )}

              {/* SIGNUP */}
              {authState.step === "signup" && (
                <>
                  <input
                    type="text"
                    placeholder="Username"
                    value={authState.username || ""}
                    onChange={(e) =>
                      setAuthState({ ...authState, username: e.target.value })
                    }
                    className="w-full p-3 rounded-xl border bg-gray-800 text-white border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />

                  <PhoneInput
                    country={"in"}
                    enableSearch
                    placeholder="Enter phone number"
                    value={value}
                    onChange={setValue}
                    containerClass="!w-full !relative !overflow-visible z-50"
                    inputClass="
                      !w-full !p-3 !pl-14 !rounded-xl !bg-[#0c1222] !text-white !border !border-gray-700
                      focus:!border-blue-500 focus:!ring-2 focus:!ring-blue-600 !outline-none
                    "
                    dropdownClass="
                      !bg-[#12182b] !text-white !border !border-gray-700 !max-h-60 !overflow-y-auto !z-50
                    "
                  />

                  <input
                    type="email"
                    placeholder="Email"
                    value={authState.email || ""}
                    onChange={(e) =>
                      setAuthState({ ...authState, email: e.target.value })
                    }
                    className="w-full p-3 rounded-xl border bg-gray-800 text-white border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />

                  <input
                    type="password"
                    placeholder="Password"
                    value={authState.password || ""}
                    onChange={(e) =>
                      setAuthState({ ...authState, password: e.target.value })
                    }
                    className="w-full p-3 rounded-xl border bg-gray-800 text-white border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />

                  <input
                    type="password"
                    placeholder="Confirm Password"
                    value={authState.confirmPassword || ""}
                    onChange={(e) =>
                      setAuthState({
                        ...authState,
                        confirmPassword: e.target.value,
                      })
                    }
                    className="w-full p-3 rounded-xl border bg-gray-800 text-white border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </>
              )}

              {/* FORGOT PASSWORD */}
              {authState.step === "forgot" && (
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={authState.email || ""}
                  onChange={(e) =>
                    setAuthState({ ...authState, email: e.target.value })
                  }
                  className="w-full p-3 rounded-xl border bg-gray-800 text-white border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              )}

              {/* OTP */}
              {authState.step === "otp" && (
                <>
                  <input
                    type="text"
                    placeholder="Enter OTP"
                    value={authState.otp || ""}
                    onChange={(e) =>
                      setAuthState({ ...authState, otp: e.target.value })
                    }
                    className="w-full p-3 rounded-xl border bg-gray-800 text-white border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <div className="flex justify-end mt-1">
                    <button
                      onClick={resendOTP}
                      className="text-sm text-green-400 hover:underline"
                      disabled={isLoading}
                    >
                      Resend OTP
                    </button>
                  </div>
                </>
              )}

              {/* RESET PASSWORD */}
              {authState.step === "reset" && (
                <>
                  <input
                    type="password"
                    placeholder="New Password"
                    value={authState.newPassword || ""}
                    onChange={(e) =>
                      setAuthState({ ...authState, newPassword: e.target.value })
                    }
                    className="w-full p-3 rounded-xl border bg-gray-800 text-white border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <input
                    type="password"
                    placeholder="Confirm New Password"
                    value={authState.confirmNewPassword || ""}
                    onChange={(e) =>
                      setAuthState({
                        ...authState,
                        confirmNewPassword: e.target.value,
                      })
                    }
                    className="w-full p-3 rounded-xl border bg-gray-800 text-white border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </>
              )}

              {/* SUBMIT BUTTON */}
              <button
                onClick={handleAuthSubmit}
                disabled={isLoading}
                className="w-full py-3 mt-4 rounded-xl font-bold text-black bg-[#00FFC6] hover:bg-[#00e6b4] shadow-[0_0_20px_#00FFC6] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "PROCESSING..." : (
                  <>
                    {authState.step === "login" && "LOGIN"}
                    {authState.step === "signup" && "CREATE ACCOUNT"}
                    {authState.step === "forgot" && "SEND OTP"}
                    {authState.step === "otp" && "VERIFY OTP"}
                    {authState.step === "reset" && "RESET PASSWORD"}
                  </>
                )}
              </button>

              {/* SWITCH FOR LOGIN / SIGNUP */}
              {(authState.step === "login" || authState.step === "signup") && (
                <p className="text-center mt-2 text-sm text-gray-400">
                  {authState.step === "login" ? (
                    <>
                      Don't have an account?{" "}
                      <span
                        className="text-green-400 cursor-pointer hover:underline"
                        onClick={() =>
                          setAuthState({ ...authState, step: "signup" })
                        }
                      >
                        Sign Up
                      </span>
                    </>
                  ) : (
                    <>
                      Already have an account?{" "}
                      <span
                        className="text-green-400 cursor-pointer hover:underline"
                        onClick={() =>
                          setAuthState({ ...authState, step: "login" })
                        }
                      >
                        Login
                      </span>
                    </>
                  )}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SECTIONS */}
      <main className="pt-[90px] bg-black">
        <HeroCh darkMode={true} />
        <Sliderimages />
        <FeaturesCh darkMode={true} />
        <PricingCh darkMode={true} />

        <HowItWorksCh darkMode={true} />
        <Computer />


        <Gemini darkMode={true} />


        <FAQCh darkMode={true} />
        <TestimonialsCh darkMode={true} />


        {/* <FooterCh darkMode={true} /> */}
      </main>
    </>
  );
};

export default NavbarCh;
