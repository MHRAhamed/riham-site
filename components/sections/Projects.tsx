"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, Code2, Lock } from "lucide-react";
import { projects } from "@/lib/data";
import GlassCard from "@/components/ui/GlassCard";
import { variants } from "@/hooks/useScrollReveal";

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={variants.fadeUp}
        >
          <span className="text-cyan-400 text-xs font-semibold tracking-widest uppercase">Portfolio</span>
          <h2 className="font-syne text-4xl md:text-5xl font-bold text-white mt-3">
            My{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa, #22d3ee)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Projects
            </span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto text-sm">
            Hands-on projects showcasing my development skills and problem-solving abilities.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
        >
          {projects.map((project, i) => (
            <ProjectCard key={i} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      variants={variants.fadeUp}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <GlassCard
        glow={project.color}
        className={`p-6 h-full flex flex-col transition-all duration-300 ${
          hovered
            ? project.color === "violet"
              ? "shadow-[0_0_40px_rgba(139,92,246,0.2)]"
              : "shadow-[0_0_40px_rgba(6,182,212,0.2)]"
            : ""
        }`}
      >
        {/* Icon + links */}
        <div className="flex items-start justify-between mb-4">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl border ${
              project.color === "violet"
                ? "border-violet-500/30 bg-violet-500/10"
                : "border-cyan-500/30 bg-cyan-500/10"
            }`}
          >
            {project.icon}
          </div>
          <div className="flex gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:border-white/20 transition-all"
              >
                <Github size={14} />
              </a>
            )}
            {!project.github && (
              <span
                className="p-2 rounded-lg bg-white/5 border border-white/5 text-slate-700 cursor-default"
                title="Private repository"
              >
                <Lock size={14} />
              </span>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-all"
              >
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>

        <h3 className="font-syne text-lg font-bold text-white mb-2">{project.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-4">{project.description}</p>

        {/* Tech badges */}
        <motion.div
          className="flex flex-wrap gap-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
        >
          {project.tech.map((t) => (
            <motion.span
              key={t}
              variants={{ hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } }}
              className={`px-2 py-1 rounded-md text-xs font-medium ${
                project.color === "violet"
                  ? "bg-violet-500/10 border border-violet-500/20 text-violet-300"
                  : "bg-cyan-500/10 border border-cyan-500/20 text-cyan-300"
              }`}
            >
              {t}
            </motion.span>
          ))}
        </motion.div>
      </GlassCard>
    </motion.div>
  );
}
