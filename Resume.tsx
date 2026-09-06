"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Resume() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section id="resume" className="relative z-20 bg-[#121212] py-32 px-[5%] md:px-[10%] border-t border-white/5 overflow-hidden">
      {/* Background glow orbs */}
      <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-indigo-600/10 blur-[130px] rounded-full" />
      <div className="pointer-events-none absolute bottom-10 right-10 w-[400px] h-[400px] bg-emerald-500/10 blur-[110px] rounded-full" />

      <div className="relative max-w-6xl mx-auto">

        {/* Header section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-indigo-400 font-mono text-sm tracking-widest uppercase mb-3">
              — Curriculum Vitae
            </p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Resume</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-emerald-400 mt-4 rounded-full" />
          </motion.div>

          {/* Download & View Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            {/* Primary Download PDF */}
            <a
              href="/Deepanshu_Singh_Resume.pdf"
              download="Deepanshu_Singh_Resume.pdf"
              className="group relative inline-flex items-center gap-3 px-7 py-3.5 rounded-full font-semibold text-sm text-black bg-white shadow-xl hover:bg-gradient-to-r hover:from-indigo-400 hover:to-emerald-400 hover:text-white transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-y-0.5 transition-transform duration-300">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download PDF
            </a>

            {/* Secondary View in Fullscreen */}
            <a
              href="/Deepanshu_Singh_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-medium text-sm text-zinc-300 border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30 hover:text-white transition-all duration-300 backdrop-blur-md hover:scale-105 active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/>
                <line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
              Open in New Tab
            </a>
          </motion.div>
        </div>

        {/* Interactive PDF Document Preview Container */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl border border-white/10 bg-[#17171c]/80 backdrop-blur-xl shadow-2xl overflow-hidden"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Top Bar of PDF Viewer */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.03]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-red-500/15 border border-red-500/30 flex items-center justify-center text-red-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
                  <polyline points="14 2 14 8 20 8"/>
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white tracking-wide">
                  Deepanshu_Singh_Resume.pdf
                </h3>
                <p className="text-xs text-zinc-400">
                  Official PDF Resume • Java Full Stack Developer
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-block px-3 py-1 text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                PDF Format Verified
              </span>
              <a
                href="/Deepanshu_Singh_Resume.pdf"
                download="Deepanshu_Singh_Resume.pdf"
                title="Download Resume"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Embedded PDF Viewer Frame */}
          <div className="relative w-full h-[650px] bg-[#0d0d0f] flex items-center justify-center">
            <object
              data="/Deepanshu_Singh_Resume.pdf#toolbar=0&navpanes=0&scrollbar=1"
              type="application/pdf"
              className="w-full h-full border-none"
            >
              {/* Fallback for browsers or devices that do not support inline PDF viewing */}
              <div className="flex flex-col items-center justify-center p-12 text-center">
                <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center mb-4 text-indigo-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/>
                    <line x1="16" y1="17" x2="8" y2="17"/>
                  </svg>
                </div>
                <p className="text-xl font-semibold text-white mb-2">Resume PDF Ready</p>
                <p className="text-sm text-zinc-400 max-w-sm mb-6">
                  Click below to view or download the complete PDF resume directly.
                </p>
                <a
                  href="/Deepanshu_Singh_Resume.pdf"
                  download="Deepanshu_Singh_Resume.pdf"
                  className="px-6 py-3 rounded-full bg-indigo-500 text-white font-medium text-sm hover:bg-indigo-400 transition-colors"
                >
                  Download PDF Resume
                </a>
              </div>
            </object>
          </div>

          {/* Footer Bar of PDF Container */}
          <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 border-t border-white/10 bg-white/[0.02] gap-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <span className="text-zinc-500">Key Highlights:</span>
              <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/8 text-zinc-300">Java</span>
              <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/8 text-zinc-300">Spring Boot</span>
              <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/8 text-zinc-300">REST APIs</span>
              <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/8 text-zinc-300">MySQL</span>
              <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/8 text-zinc-300">Gurugram University</span>
            </div>

            <a
              href="/Deepanshu_Singh_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5 transition-colors"
            >
              View Fullscreen Document
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7"/>
                <polyline points="7 7 17 7 17 17"/>
              </svg>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

