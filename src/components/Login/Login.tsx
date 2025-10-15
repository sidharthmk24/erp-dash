// LoginPage.jsx
"use client";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from 'framer-motion';

type LoginProps = {
  leftImageSrc: string;
  welcomeText: string;
  welcomeSubText?: string;
  headingUnderLogo?: string;
  headingSubUnderLogo?: string;
  input1Label: string;
  input1Placeholder: string;
  input2Label: string;
  input2Placeholder: string;
  submitText: string;
  forgotPassword?:string
};

export default function LoginPage({
  leftImageSrc,
  welcomeText,
  welcomeSubText,
  headingUnderLogo,
  headingSubUnderLogo,
  input1Label,
  input1Placeholder,
  input2Label,
  input2Placeholder,
  submitText,
  forgotPassword
}: LoginProps) {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const masked = useMemo(() => "*".repeat(password.length), [password]);
  const [forgotOpen, setForgotOpen] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm flex w-[960px] h-[520px] overflow-hidden ">
        {/* Left side: Dummy Image + Welcome */}
        <div className="relative w-[420px] ">
          <div className="absolute inset-0 flex text-center  flex-col top-20 justify-top items-center z-20 pointer-events-none ">
            <span className="text-[38px] font-bold text-[#202020]">
              {welcomeText}
            </span>
            <span className="text-[24px]   px-12   text-[#202020]">
              {welcomeSubText}
            </span>
          </div>
          <div className="absolute inset-0 flex items-end justify-center p-4 pb-5">
            {/* Dummy illustration - replace with your own */}
            <img
              src={leftImageSrc}
              alt=""
              className="max-w-full max-h-full object-contain"
            />
          </div>
        </div>
        {/* Right side: Form */}
        <div className="flex flex-col justify-center items-start flex-1 px-22">
          {/* Logo - replace src with your actual logo */}
          <div className="w-full flex items-start justify-start py-3">
            <img
              src="/images/mmLogo.png"
              alt="megamind logo"
              className="h-10 w-auto"
            />
          </div>
          {headingUnderLogo ? (
            <div className="w-full flex flex-col items-start justify-center  mb-4 ">
              <h2 className="text-[28px] font-medium  text-[#202020] text-start">
                {headingUnderLogo}
              </h2>
              <p className="text-[13px]  text-[#202020] text-start">
                {headingSubUnderLogo}
              </p>
            </div>
          ) : null}
          <form className="w-full max-w-[420px]">
            <label className="block text-[13px] font-medium text-gray-700 mb-2">
              {input1Label}
            </label>
            <input
              type="text"
              placeholder={input1Placeholder}
              className="mb-5 w-full h-10 px-3 border border-gray-300 rounded-md focus:outline-none focus:border-red-500 text-[#202020] placeholder-gray-400"
            />

            <div className="flex items-center justify-between mb-2">
              <label className="block text-[13px] font-medium text-gray-700">
                {input2Label}
              </label>
              <button
                type="button"
                onClick={() => setForgotOpen(true)}
                className="text-[11px] font-medium text-red-500 hover:text-red-600 underline-offset-2 hover:underline"
              >
                {forgotPassword}
              </button>
            </div>
          <div className="mb-4 relative">
  <input
    type="text"
    value={show ? password : masked}
    onChange={(e) => {
      const val = e.target.value;
      if (show) {
        setPassword(val);
      } else {
        if (val.length > masked.length) {
          const added = val.slice(-1);
          setPassword((prev) => prev + added);
        } else if (val.length < masked.length) {
          setPassword((prev) => prev.slice(0, -1));
        }
      }
    }}

    // ${show?"pt-2":"pt-2"}
    placeholder={input2Placeholder}
    className={`w-full h-10 pr-10 pl-3  ${show?"":"pt-1.5"}  border border-gray-300 rounded-md focus:outline-none focus:border-red-500 text-[#202020] placeholder-gray-400`}
    autoComplete="new-password"
  />
  <button
    type="button"
    aria-label={show ? 'Hide password' : 'Show password'}
    onClick={() => setShow((s) => !s)}
    className={`absolute right-2 top-1/2  -translate-y-1/2 p-1  text-gray-500 hover:text-gray-700 transition-transform duration-200 `}
  >
    <AnimatePresence mode="wait">
      {show ? (
        <motion.img
          key="eye-open"
       src='/svgs/previewIcon.svg'
          className="h-5 w-5"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          exit={{ scaleY: 0 }}
          transition={{ duration: 0.3 }}
        >
         
        </motion.img>
      ) : (
        <motion.img
          key="eye-closed"
          src="/svgs/previewCloseIcon.svg"
      
       
          className="h-5 w-5"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          exit={{ scaleY: 0 }}
          transition={{ duration: 0.3 }}
        >
        </motion.img>
      )}
    </AnimatePresence>
  </button>
</div>

            <div className="flex items-center gap-2 mb-6">
              <input
                id="remember"
                type="checkbox"
                className="h-4 w-4 accent-red-500"
              />
              <label htmlFor="remember" className="text-sm text-gray-700">
                Remember Me
              </label>
            </div>
            <button
              type="submit"
              className="w-full bg-red-600 text-white text-[14px]  h-11 rounded-md hover:bg-red-700 transition-colors"
            >
              {submitText}
            </button>
          </form>
        </div>
      </div>
      {/* Forgot Password Modal */}
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity ${
          forgotOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!forgotOpen}
      >
        <div
          className="absolute inset-0 bg-black/60"
          onClick={() => setForgotOpen(false)}
        />
        <div
          role="dialog"
          aria-modal="true"
          className={`relative top-12 w-[440px] h-[460px] max-w-[90vw]  rounded-2xl bg-[#c92327] shadow-2xl px-10 pt-10 pb-8 text-white transition-all duration-200 ${
            forgotOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-1"
          }`}
        >
          <button
            aria-label="Close"
            onClick={() => setForgotOpen(false)}
            className="absolute top-3 right-3 text-white/90 hover:text-white"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
            >
              <path d="M18.3 5.7 12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7 2.9 18.3 9.2 12 2.9 5.7 4.3 4.3l6.3 6.3 6.3-6.3z" />
            </svg>
          </button>

          <div className="w-full flex items-center justify-center mb-6">
            <img
              src="/images/2.png"
              alt="Reset email sent"
              className="h-[250px] w-auto object-contain"
            />
          </div>
          <h3 className="text-center text-[22px] leading-snug font-semibold mb-2">
            Check your email for the
            <br />
            password reset link
          </h3>
          <p className="text-center text-sm text-white/80">
            Didn't get a mail?
            <button
              className="ml-1 underline underline-offset-4 hover:text-white"
              type="button"
            >
              Click here to resend
            </button>
          </p>
        </div>
      </div>
      <div className="fixed bottom-4 left-0 right-0 text-center text-[11px] text-gray-500">
        Created by Megamind Advertising Pvt. Ltd.
      </div>
    </div>
  );
}
