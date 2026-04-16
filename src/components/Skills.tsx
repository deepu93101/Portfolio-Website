"use client";

import { motion } from "framer-motion";

const skillGroups = [
  {
    category: "Programming Languages",
    accent: "from-indigo-500 to-blue-400",
    glow: "bg-indigo-500/10",
    border: "hover:border-indigo-500/40",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    skills: [
      { name: "C++", note: "" },
      { name: "Python", note: "" },
      { name: "Java", note: "Working Knowledge" },
    ],
  },
  {
    category: "Frameworks & Technologies",
    accent: "from-violet-500 to-purple-400",
    glow: "bg-violet-500/10",
    border: "hover:border-violet-500/40",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
    skills: [
      { name: "Spring Boot", note: "" },
    ],
  },
  {
    category: "Databases",
    accent: "from-emerald-500 to-teal-400",
    glow: "bg-emerald-500/10",
    border: "hover:border-emerald-500/40",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/>
      </svg>
    ),
    skills: [
      { name: "MySQL", note: "" },
    ],
  },
  {
    category: "Version Control",
    accent: "from-orange-500 to-amber-400",
    glow: "bg-orange-500/10",
    border: "hover:border-orange-500/40",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>
      </svg>
    ),
    skills: [
      { name: "Git", note: "" },
      { name: "GitHub", note: "" },
    ],
  },
  {
    category: "Development Tools & IDEs",
    accent: "from-pink-500 to-rose-400",
    glow: "bg-pink-500/10",
    border: "hover:border-pink-500/40",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
      </svg>
    ),
    skills: [
      { name: "VS Code", note: "" },
      { name: "Cursor AI", note: "" },
      { name: "Replit", note: "" },
      { name: "Antigravity", note: "" },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative z-20 bg-[#121212] py-32 px-[5%] md:px-[10%] border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Skills</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-emerald-400 mt-6 rounded-full" />
          <p className="mt-6 text-zinc-400 text-lg max-w-xl">
            Technologies and tools I work with to build reliable software.
          </p>
        </motion.div>

        {/* Skill cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillGroups.map((group) => (
            <motion.div
              key={group.category}
              variants={cardVariants}
              className={`group relative flex flex-col gap-5 p-7 rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-md transition-all duration-300 ${group.border} hover:bg-white/[0.06] overflow-hidden`}
            >
              {/* Background glow */}
              <div className={`absolute inset-0 ${group.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none blur-2xl`} />

              {/* Header */}
              <div className="relative z-10 flex items-center gap-3">
                <div className={`flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${group.accent} text-white shadow-lg`}>
                  {group.icon}
                </div>
                <h3 className="text-sm font-semibold uppercase tracking-widest text-zinc-400 group-hover:text-zinc-200 transition-colors duration-300">
                  {group.category}
                </h3>
              </div>

              {/* Divider */}
              <div className={`relative z-10 h-px w-full bg-gradient-to-r ${group.accent} opacity-20`} />

              {/* Skills list */}
              <ul className="relative z-10 flex flex-col gap-3">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${group.accent}`} />
                      <span className="text-base font-medium text-white/80 group-hover:text-white transition-colors duration-300">
                        {skill.name}
                      </span>
                    </div>
                    {skill.note && (
                      <span className="text-xs text-zinc-500 bg-white/5 px-2 py-0.5 rounded-full border border-white/8">
                        {skill.note}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
