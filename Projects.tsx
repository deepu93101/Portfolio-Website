"use client";

import { motion } from "framer-motion";

const projects = [
  {
    id: "student-management-api",
    title: "Student Management System – REST API",
    subtitle: "Robust Java & Spring Boot Backend Service",
    description:
      "Built a high-performance RESTful CRUD API for managing student records using Spring Boot, Spring Data JPA, and MySQL. Features DTO-based request handling, strict Bean Validation, and centralized Global Exception Handling to maximize API reliability and maintainability.",
    tags: ["Java", "Spring Boot", "Spring Data JPA", "Hibernate", "MySQL", "Postman", "DBeaver"],
    github: "https://github.com/deepu93101/StudentManagementCrudAPI",
    flow: ["Postman", "REST API", "Spring Data JPA", "MySQL"],
    highlights: [
      {
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-400">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
        ),
        title: "DTO & Bean Validation",
        desc: "Implemented clean data transfer objects with strict validation constraints on incoming payloads.",
      },
      {
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400">
            <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
          </svg>
        ),
        title: "Global Exception Handling",
        desc: "Centralized error handling with ControllerAdvice to ensure structured, consistent JSON error responses.",
      },
      {
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400">
            <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/>
          </svg>
        ),
        title: "ORM & Database Persistence",
        desc: "Leveraged Spring Data JPA and Hibernate for seamless object-relational mapping with MySQL database.",
      },
      {
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        ),
        title: "End-to-End Verification",
        desc: "Integrated and verified data flow across all layers: Postman ➔ REST API ➔ JPA/Hibernate ➔ MySQL via DBeaver.",
      },
    ],
  },
];

export default function Projects() {
  return (
    <section id="work" className="relative z-20 bg-[#121212] py-32 px-[5%] md:px-[10%] border-t border-white/5 overflow-hidden">
      {/* Glow ambient background */}
      <div className="pointer-events-none absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-indigo-600/10 blur-[130px] rounded-full" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-emerald-500/10 blur-[120px] rounded-full" />

      <div className="relative max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <p className="text-indigo-400 font-mono text-sm tracking-widest uppercase mb-3">
            — Featured Work
          </p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-emerald-400 mt-6 rounded-full" />
        </motion.div>

        {/* Projects List */}
        <div className="flex flex-col gap-16">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl overflow-hidden hover:border-white/20 transition-all duration-500"
            >
              {/* Top Accent Bar */}
              <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400" />

              <div className="p-8 md:p-12 flex flex-col gap-8">
                
                {/* Header info & Title */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div>
                    <span className="inline-block px-3 py-1 text-xs font-mono text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-full mb-3">
                      Featured REST API Project
                    </span>
                    <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight group-hover:text-indigo-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-zinc-400 text-sm mt-1">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* GitHub CTA Button */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full font-semibold text-sm text-white bg-white/10 hover:bg-white border border-white/15 hover:text-black transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shrink-0 w-fit"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                    View Repository
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
                    </svg>
                  </a>
                </div>

                {/* Description */}
                <p className="text-zinc-300 text-base md:text-lg leading-relaxed">
                  {project.description}
                </p>

                {/* Data Flow Pipeline Visualizer */}
                <div className="bg-black/40 rounded-2xl p-5 border border-white/8">
                  <p className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-3">
                    Data Flow Pipeline
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm font-medium">
                    <span className="px-3.5 py-1.5 rounded-xl bg-orange-500/15 border border-orange-500/30 text-orange-300">
                      Postman
                    </span>
                    <span className="text-zinc-500">➔</span>
                    <span className="px-3.5 py-1.5 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-300">
                      Spring Boot REST API
                    </span>
                    <span className="text-zinc-500">➔</span>
                    <span className="px-3.5 py-1.5 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-300">
                      Spring Data JPA / Hibernate
                    </span>
                    <span className="text-zinc-500">➔</span>
                    <span className="px-3.5 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                      MySQL Database (DBeaver)
                    </span>
                  </div>
                </div>

                {/* Highlights Grid */}
                <div>
                  <h4 className="text-sm font-mono text-zinc-400 uppercase tracking-widest mb-4">
                    Key Architecture &amp; Features
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.highlights.map((h, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3.5 p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors"
                      >
                        <div className="p-2 rounded-lg bg-white/5 shrink-0 mt-0.5">
                          {h.icon}
                        </div>
                        <div>
                          <h5 className="text-sm font-semibold text-white">
                            {h.title}
                          </h5>
                          <p className="text-xs text-zinc-400 mt-1 leading-normal">
                            {h.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-mono text-zinc-300 bg-white/5 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}


