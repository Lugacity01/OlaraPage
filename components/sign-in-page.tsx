"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import logo from '@/public/log.png'

export function SignInPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <div
      className="lg:h-[700px] min-h-full w-full 
          max-w-lg 
          lg:rounded-2xl  justify-self-center p-6 lg:max-w-6xl justify-center  flex"
    >
      {/* Left Side - Sign In Form */}

      <div
        className="w-full lg:w-[500px] shadow-2xl flex items-center justify-center p-6 lg:p-12 flex-shrink-0 "
        style={{ backgroundColor: "#F7FAFC" }}
      >
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="mb-8">
            <div className="flex items-center gap-2">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-white text-sm font-bold"
               
              >
               
                <Image src={logo}/>
              </div>
              <span
                className="text-lg font-semibold"
                style={{ color: "#1C4532" }}
              >
                olara
              </span>
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-bold mb-2" style={{ color: "#171923" }}>
            Sign in
          </h1>

          <p className="text-sm mb-6" style={{ color: "#718096" }}>
            Don't have an account?{" "}
            <a
              href="#"
              className="font-semibold underline"
              style={{ color: "#1C4532" }}
            >
              Create now
            </a>
          </p>

          {/* Email Input */}
          <div className="mb-5">
            <label
              className="text-sm font-medium block mb-2"
              style={{ color: "#4A5568" }}
            >
              E-mail
            </label>
            <input
              type="email"
              placeholder="example@gmail.com"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0 transition"
              style={{
                backgroundColor: "#F7FAFC",
                borderColor: "#CBD5E0",
                color: "#171923",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#1C4532";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#CBD5E0";
              }}
            />
          </div>

          {/* Password Input */}
          <div className="mb-4">
            <label
              className="text-sm font-medium block mb-2"
              style={{ color: "#4A5568" }}
            >
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="8***"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0 transition pr-10"
                style={{
                  backgroundColor: "#F7FAFC",
                  borderColor: "#CBD5E0",
                  color: "#171923",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#1C4532";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#CBD5E0";
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between mb-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded"
                style={{
                  accentColor: "#1C4532",
                  borderColor: "#CBD5E0",
                }}
              />
              <span className="text-sm" style={{ color: "#718096" }}>
                Remember me
              </span>
            </label>
            <a
              href="#"
              className="text-sm underline"
              style={{ color: "#4A5568" }}
            >
              Forgot Password?
            </a>
          </div>

          {/* Sign In Button */}
          <button
            className="w-full py-3 rounded-full font-semibold text-white mb-4 hover:opacity-90 transition"
            style={{ backgroundColor: "#1C4532" }}
          >
            Sign in
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-4">
            <div
              className="flex-1"
              style={{ backgroundColor: "#CBD5E0", height: "1px" }}
            />
            <span className="text-xs" style={{ color: "#A0AEC0" }}>
              or
            </span>
            <div
              className="flex-1"
              style={{ backgroundColor: "#CBD5E0", height: "1px" }}
            />
          </div>

          {/* Social Login Buttons */}
          <button
            className="w-full py-3 border rounded-lg font-medium flex items-center justify-center gap-2 mb-3 hover:bg-gray-50 transition"
            style={{
              borderColor: "#CBD5E0",
              color: "#718096",
            }}
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#1F2937"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Continue with Google
          </button>

          <button
            className="w-full py-3 border rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-gray-50 transition"
            style={{
              borderColor: "#CBD5E0",
              color: "#718096",
            }}
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#1877F2">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            Continue with Facebook
          </button>
        </div>
      </div>

      {/* Right Side - Promotional Content (Desktop Only) */}
      <div
        className="hidden lg:flex flex-1 flex-col items-center justify-center px-6 py-12 relative overflow-hidden"
        style={{ backgroundColor: "#1C4532" }}
      >
        {/* Support Button */}
        <div className="absolute top-6 right-6">
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-white text-sm hover:bg-white/10 transition"
            style={{ color: "white" }}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Support
          </button>
        </div>

        {/* Main Content */}
        <div className="max-w-xl mt-20 text-center z-10">
          {/* Card Showcase */}
          <div className="mb-8 bg-white p-6 rounded-xl shadow-2xl">
            <div className="grid grid-cols-12  items-center gap-4">
              <div className="text-left col-span-6">
                {/* Text Content */}
                <h2 className="text-3xl font-bold text-[#1C4532] mb-4">
                  Reach financial
                  <br />
                  goals faster
                </h2>
                <p className="text-[#1C4532] text-sm mb-6 leading-relaxed">
                  Use your Venue card around the world with no hidden fees,
                  hold, transfer and spend money.
                </p>

                <button className="px-6 py-2 rounded-full font-semibold bg-[#1C4532] shadow-2xl text-white mb-12 hover:opacity-90 transition">
                  Learn more
                </button>
              </div>

              <div className="col-span-6 ml-32">
                <div className="flex items-center justify-center">
                  {/* Card 1 - Rotated */}
                  <div
                    className="absolute w-56 h-32 rounded-xl shadow-2xl p-4 flex flex-col justify-between"
                    style={{
                      backgroundColor: "#4A7C66",
                      transform:
                        "rotate(-15deg) translateX(-40px) translateY(20px)",
                      zIndex: 1,
                    }}
                  >
                    <div className="text-white text-sm font-medium">Solara</div>
                    <div className="text-white text-lg font-bold tracking-wider">
                      7812 2139 0823 XXXX
                    </div>
                    <div className="flex justify-between text-white text-xs">
                      <span>
                        VALID THRU
                        <br />
                        05/24
                      </span>
                      <span>
                        CVV
                        <br />
                        09X
                      </span>
                    </div>
                  </div>
                  {/* Card 2 - Overlay */}
                  <div
                    className="absolute w-56 h-32 rounded-xl shadow-2xl p-4 flex flex-col justify-between"
                    style={{
                      backgroundColor: "#2D5C4F",
                      transform:
                        "rotate(5deg) translateX(40px) translateY(-10px)",
                      zIndex: 2,
                    }}
                  >
                    <div className="text-white text-sm font-medium">
                      Glassy.
                    </div>
                    <div className="text-white text-lg font-bold tracking-wider">
                      7812 2139 0823 XXXX
                    </div>
                    <div className="flex justify-between text-white text-xs">
                      <span>
                        VALID THRU
                        <br />
                        05/24
                      </span>
                      <span>
                        CVV
                        <br />
                        09X
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div
              className="absolute bg-white px-8 py-3 left-96 rounded-xl flex items-center justify-center gap-3 
  shadow-[0px_4px_20px_rgba(0,0,0,0.15)]"
            >
              <svg
                className="w-5 h-5 text-[#1C4532]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
              </svg>

              <div className="text-left">
                <div className="text-xs text-[#1C4532]">Earnings</div>
                <div className="text-2xl font-bold text-[#1C4532]">$350.40</div>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="border-t border-white/20 pt-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              Introducing new features
            </h3>
            <p className="text-white/80 text-sm leading-relaxed mb-8">
              Analyzing previous trends ensures that businesses always make the
              right decision. And as the scale of the decision and it's impact
              magnifies...
            </p>
          </div>

          {/* Navigation Dots */}
          <div className="flex items-center justify-center gap-2 mt-8">
            <div className="w-2 h-2 rounded-full bg-white/40" />
            <div className="w-2 h-2 rounded-full bg-white" />
            <div className="w-2 h-2 rounded-full bg-white/40" />
          </div>
        </div>
      </div>
    </div>
  );
}
