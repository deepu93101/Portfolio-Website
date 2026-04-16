"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Section 1: 0% scroll (Fades out by 20%)
  const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -100]);
  const opacity1 = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  // Section 2: 30% scroll (Fades in at 25%, out by 45%)
  const y2 = useTransform(scrollYProgress, [0.25, 0.45], [100, -100]);
  const opacity2 = useTransform(scrollYProgress, [0.25, 0.35, 0.45], [0, 1, 0]);

  // Section 3: 60% scroll (Fades in at 55%, out by 85%)
  const y3 = useTransform(scrollYProgress, [0.55, 0.85], [100, -100]);
  const opacity3 = useTransform(scrollYProgress, [0.55, 0.70, 0.85], [0, 1, 0]);

  return (
    <div ref={containerRef} className="absolute inset-x-0 top-0 h-[500vh] z-10 pointer-events-none">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center px-[5%] md:px-[10%]">
        
        {/* Section 1 */}
        <motion.div 
          style={{ y: y1, opacity: opacity1 }}
          className="absolute inset-0 flex items-center justify-center text-center"
        >
          <div className="flex flex-col">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-4">
              Deepanshu Singh.
            </h1>
            <p className="text-xl md:text-3xl text-zinc-300 font-light">
              Java Developer.
            </p>
          </div>
        </motion.div>

        {/* Section 2 */}
        <motion.div 
          style={{ y: y2, opacity: opacity2 }}
          className="absolute inset-0 flex items-center justify-start px-[5%] md:px-[10%]"
        >
          <h2 className="text-4xl md:text-6xl font-semibold max-w-2xl leading-tight">
            I build digital <span className="text-indigo-400">experiences.</span>
          </h2>
        </motion.div>

        {/* Section 3 */}
        <motion.div 
          style={{ y: y3, opacity: opacity3 }}
          className="absolute inset-0 flex items-center justify-end px-[5%] md:px-[10%] text-right"
        >
          <h2 className="text-4xl md:text-6xl font-semibold max-w-2xl leading-tight">
            Bridging <span className="text-emerald-400">design</span> and engineering.
          </h2>
        </motion.div>

      </div>
    </div>
  );
}
