"use client";

import { motion } from "framer-motion";

export default function Projects() {
  return (
    <section id="work" className="relative z-20 bg-[#121212] py-32 px-[5%] md:px-[10%] border-t border-white/5">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-emerald-400 mt-6 rounded-full" />
        </motion.div>

        {/* Coming soon card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex flex-col items-center justify-center py-24 px-8 rounded-3xl border border-dashed border-white/15 bg-white/[0.02] overflow-hidden"
        >
          {/* Glow orb */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[200px] bg-indigo-500/10 blur-[80px] rounded-full pointer-events-none" />

          {/* Animated clock icon */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-14 h-14 rounded-full border-2 border-dashed border-indigo-500/40 flex items-center justify-center mb-6"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-400">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
          </motion.div>

          <p className="text-2xl md:text-3xl font-semibold text-white/70 tracking-tight text-center">
            Will be uploaded soon
          </p>
          <p className="text-zinc-500 mt-3 text-center text-sm max-w-xs">
            Projects are on the way — check back shortly.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

