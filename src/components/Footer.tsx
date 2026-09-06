"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer id="contact" className="relative z-20 bg-[#0a0a0a] text-white pt-32 pb-12 px-[5%] md:px-[10%] overflow-hidden">
      {/* Decorative gradient orb */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-indigo-500/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-6xl mx-auto flex flex-col items-center text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="text-5xl md:text-8xl font-bold tracking-tighter mb-8"
        >
          Turning ideas into reliable <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">software—ready when you are.</span>
        </motion.h2>
        
        <motion.div
           initial={{ opacity: 0, scale: 0.8 }}
           whileInView={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
           viewport={{ once: true, margin: "-50px" }}
           className="mt-8"
        >
          <a href="mailto:learnerdeepanshu@gmail.com" className="group relative inline-flex items-center justify-center px-10 py-5 font-bold text-black border border-white/20 bg-white rounded-full overflow-hidden transition-transform hover:scale-105 active:scale-95">
            <span className="absolute inset-0 w-full h-full bg-gradient-to-br from-indigo-500 via-purple-500 to-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"></span>
            <span className="relative z-10 group-hover:text-white transition-colors duration-300 flex items-center gap-2 text-lg">
              Let&apos;s talk
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300">
                <line x1="5" y1="19" x2="19" y2="5"></line>
                <polyline points="10 5 19 5 19 14"></polyline>
              </svg>
            </span>
          </a>
        </motion.div>

        {/* Social connect buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-col sm:flex-row items-center gap-4 mt-6"
        >
          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/deepxanshu"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-7 py-3.5 rounded-full border border-white/15 bg-white/5 hover:bg-[#0A66C2]/20 hover:border-[#0A66C2]/60 transition-all duration-300 hover:scale-105 active:scale-95 backdrop-blur-sm"
          >
            {/* LinkedIn icon */}
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-[#0A66C2]">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors duration-300">
              Connect on LinkedIn
            </span>
          </a>

          {/* Twitter / X */}
          <a
            href="https://x.com/_deepxnshu_"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-7 py-3.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/40 transition-all duration-300 hover:scale-105 active:scale-95 backdrop-blur-sm"
          >
            {/* X / Twitter icon */}
            <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor" className="text-white">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
            <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors duration-300">
              Connect on Twitter
            </span>
          </a>
        </motion.div>
        
        <div className="w-full h-[1px] bg-white/10 mt-32 mb-8" />
        
        <div className="w-full flex flex-col md:flex-row justify-between items-center text-zinc-500 text-sm">
          <p>© {new Date().getFullYear()} Deepanshu Singh. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="https://linkedin.com/in/deepxanshu" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="https://x.com/_deepxnshu_" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
