"use client";

import { motion } from "framer-motion";

export default function Resume() {
  return (
    <section id="resume" className="relative z-20 bg-[#121212] py-32 px-[5%] md:px-[10%] border-t border-white/5">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Resume</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-emerald-400 mt-6 rounded-full" />
        </motion.div>

        {/* Coming soon card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex flex-col items-center justify-center py-28 px-8 rounded-3xl border border-dashed border-white/15 bg-white/[0.02] overflow-hidden"
        >
          {/* Glow orb */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[200px] bg-emerald-500/8 blur-[100px] rounded-full pointer-events-none" />

          {/* Animated document icon */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-16 h-16 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-center mb-6"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10 9 9 9 8 9"/>
            </svg>
          </motion.div>

          <p className="text-2xl md:text-3xl font-semibold text-white/70 tracking-tight text-center">
            Will be uploaded soon
          </p>
          <p className="text-zinc-500 mt-3 text-center text-sm max-w-xs">
            Resume is being prepared — it will be available for download shortly.
          </p>

          {/* Disabled download button */}
          <div className="mt-8 flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/10 bg-white/5 text-white/30 text-sm font-medium cursor-not-allowed select-none">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Download Resume
          </div>
        </motion.div>

      </div>
    </section>
  );
}
