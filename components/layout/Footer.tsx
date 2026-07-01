"use client";
import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative py-8 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <motion.button
          onClick={() => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" })}
          className="font-syne text-lg font-bold"
          whileHover={{ scale: 1.05 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span className="text-violet-400">MHR</span>
          <span className="text-cyan-400">.</span>
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-slate-600"
        >
          © 2025 {personalInfo.name} · Built with Next.js & Framer Motion
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex gap-5"
        >
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 hover:text-violet-400 transition-colors"
          >
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 hover:text-cyan-400 transition-colors"
          >
            LinkedIn
          </a>
        </motion.div>
      </div>
    </footer>
  );
}
