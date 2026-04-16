"use client";

import { motion } from "framer-motion";

const skills = [
  { label: "Java", icon: "☕" },
  { label: "Spring Boot", icon: "🌱" },
  { label: "REST APIs", icon: "🔗" },
  { label: "SQL", icon: "🗄️" },
  { label: "Git & GitHub", icon: "🐙" },
  { label: "Next.js", icon: "▲" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-[#121212] text-white py-32 px-[5%] md:px-[10%] overflow-hidden"
    >
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px]" />

      <div className="relative max-w-6xl mx-auto">
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-indigo-400 font-mono text-sm tracking-widest uppercase mb-4"
        >
          — about me
        </motion.p>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: heading + bio paragraphs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-10"
            >
              Who I{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">
                am.
              </span>
            </motion.h2>

            <motion.p variants={itemVariants} className="text-zinc-300 text-lg leading-relaxed mb-6">
              Hi, I'm <span className="text-white font-semibold">Deepanshu Singh</span>, a Computer
              Science undergraduate at{" "}
              <span className="text-indigo-300">Gurugram University, Gurugram</span>. I'm a
              passionate and motivated fresher currently looking for opportunities to kick-start my
              career in the tech industry.
            </motion.p>

            <motion.p variants={itemVariants} className="text-zinc-300 text-lg leading-relaxed mb-6">
              I specialize in building{" "}
              <span className="text-emerald-300 font-medium">REST APIs</span> and have been actively
              working with Java technologies, especially{" "}
              <span className="text-emerald-300 font-medium">Spring Boot</span>. I enjoy exploring
              how backend systems work and continuously strive to improve my skills by learning new
              tools and frameworks.
            </motion.p>

            <motion.p variants={itemVariants} className="text-zinc-300 text-lg leading-relaxed">
              My goal is to become a proficient{" "}
              <span className="text-white font-semibold">Java Full Stack Developer</span>, capable
              of building scalable and efficient web applications. I'm always eager to learn, take
              on challenges, and grow as a developer while contributing meaningfully to real-world
              projects.
            </motion.p>
          </motion.div>

          {/* Right: skills grid + status card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col gap-8"
          >
            {/* Status card */}
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-5 py-4 w-fit backdrop-blur-sm">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400" />
              </span>
              <p className="text-sm text-zinc-300">
                Available for internships &amp; full-time roles
              </p>
            </div>

            {/* Skills */}
            <div>
              <p className="text-zinc-500 text-xs font-mono tracking-widest uppercase mb-4">
                Technologies
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {skills.map((skill, i) => (
                  <motion.div
                    key={skill.label}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.2 + i * 0.07,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05, borderColor: "rgba(99,102,241,0.5)" }}
                    className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-medium text-zinc-200 cursor-default transition-colors"
                  >
                    <span className="text-base">{skill.icon}</span>
                    {skill.label}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education card */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
              <p className="text-zinc-500 text-xs font-mono tracking-widest uppercase mb-3">
                Education
              </p>
              <p className="text-white font-semibold text-base">B.Tech — Computer Science</p>
              <p className="text-zinc-400 text-sm mt-1">Gurugram University, Gurugram</p>
              <span className="inline-block mt-3 text-xs text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1">
                Fresher · Actively Seeking Roles
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
