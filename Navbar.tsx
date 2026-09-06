"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[5%] md:px-[10%] py-5 pointer-events-auto"
    >
      {/* Logo */}
      <div className="font-bold text-2xl tracking-tighter text-white">
        Deepanshu<span className="text-indigo-500">.</span>
      </div>

      {/* Desktop nav links */}
      <div className="hidden md:flex gap-8 text-sm font-medium text-white/70 bg-white/5 px-6 py-2 rounded-full border border-white/10 backdrop-blur-md">
        <a href="#work" className="hover:text-white transition-colors">Work</a>
        <a href="#about" className="hover:text-white transition-colors">About</a>
        <a href="#resume" className="hover:text-white transition-colors">Resume</a>

        {/* Contact with dropdown */}
        <div
          className="relative"
          onMouseEnter={() => setContactOpen(true)}
          onMouseLeave={() => setContactOpen(false)}
        >
          <a
            href="#contact"
            className="hover:text-white transition-colors"
          >
            Contact
          </a>

          <AnimatePresence>
            {contactOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute right-0 top-full mt-3 w-64 rounded-2xl border border-white/10 bg-[#0d0d0d]/90 backdrop-blur-xl shadow-2xl p-4 flex flex-col gap-3"
              >
                {/* Decorative glow */}
                <div className="absolute -top-px left-1/2 -translate-x-1/2 w-24 h-[1px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />

                {/* Email */}
                <a
                  href="mailto:learnerdeepanshu@gmail.com"
                  className="group flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 hover:bg-indigo-500/20 border border-white/8 hover:border-indigo-500/40 transition-all duration-300"
                >
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                    </svg>
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs text-zinc-500">Email</span>
                    <span className="text-sm text-zinc-300 group-hover:text-white transition-colors">learnerdeepanshu@gmail.com</span>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://linkedin.com/in/deepxanshu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 hover:bg-[#0A66C2]/20 border border-white/8 hover:border-[#0A66C2]/40 transition-all duration-300"
                >
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#0A66C2]/20 text-[#0A66C2]">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs text-zinc-500">LinkedIn</span>
                    <span className="text-sm text-zinc-300 group-hover:text-white transition-colors">deepxanshu</span>
                  </div>
                </a>

                {/* Twitter / X */}
                <a
                  href="https://x.com/_deepxnshu_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/8 hover:border-white/30 transition-all duration-300"
                >
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs text-zinc-500">Twitter / X</span>
                    <span className="text-sm text-zinc-300 group-hover:text-white transition-colors">_deepxnshu_</span>
                  </div>
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* CTA button */}
      <a
        href="mailto:learnerdeepanshu@gmail.com"
        className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-indigo-400 hover:text-white transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-indigo-500/10"
      >
        Let&apos;s Talk
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="5" y1="19" x2="19" y2="5"/><polyline points="10 5 19 5 19 14"/>
        </svg>
      </a>

      {/* Mobile hamburger */}
      <div className="md:hidden flex flex-col gap-1.5 cursor-pointer">
        <div className="w-6 h-0.5 bg-white"></div>
        <div className="w-6 h-0.5 bg-white"></div>
        <div className="w-4 h-0.5 bg-white"></div>
      </div>
    </motion.nav>
  );
}

