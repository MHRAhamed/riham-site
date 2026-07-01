"use client";
import { motion } from "framer-motion";
import { SiPython, SiPhp, SiLaravel, SiLinux, SiGit, SiWireshark } from "react-icons/si";
import { FaJava, FaShieldAlt, FaNetworkWired, FaServer } from "react-icons/fa";
import { BsTerminalFill } from "react-icons/bs";
import { VscDebugConsole } from "react-icons/vsc";
import { skillGroups, certifications } from "@/lib/data";
import GlassCard from "@/components/ui/GlassCard";
import { variants } from "@/hooks/useScrollReveal";

const iconMap: Record<string, React.ReactNode> = {
  Python: <SiPython />,
  Java: <FaJava />,
  PHP: <SiPhp />,
  Laravel: <SiLaravel />,
  Bash: <BsTerminalFill />,
  PowerShell: <VscDebugConsole />,
  Wireshark: <SiWireshark />,
  "Linux Admin": <SiLinux />,
  "Windows Admin": <FaServer />,
  Git: <SiGit />,
  "Ethical Hacking": <FaShieldAlt />,
  "Network Defense": <FaNetworkWired />,
  "TCP/IP": <FaNetworkWired />,
  "Penetration Testing": <FaShieldAlt />,
};

const defaultIcon = (color: "violet" | "cyan") => (
  <span
    className={`w-3 h-3 rounded-full block ${
      color === "violet" ? "bg-violet-400" : "bg-cyan-400"
    }`}
  />
);

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={variants.fadeUp}
        >
          <span className="text-violet-400 text-xs font-semibold tracking-widest uppercase">Expertise</span>
          <h2 className="font-syne text-4xl md:text-5xl font-bold text-white mt-3">
            Tech{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa, #22d3ee)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Skills
            </span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto text-sm">
            A broad skill set spanning cybersecurity, networking, programming, and systems administration.
          </p>
        </motion.div>

        {/* Skill groups grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.07, delayChildren: gi * 0.08 } },
              }}
            >
              <GlassCard glow={group.color} className="p-6">
                <h3
                  className={`font-syne text-base font-bold mb-5 ${
                    group.color === "violet" ? "text-violet-400" : "text-cyan-400"
                  }`}
                >
                  {group.category}
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {group.items.map((skill) => (
                    <motion.div
                      key={skill}
                      variants={variants.popIn}
                      whileHover={{ scale: 1.06, y: -2 }}
                      className={`flex flex-col items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/5 cursor-default transition-all duration-200 hover:border-${
                        group.color === "violet" ? "violet" : "cyan"
                      }-500/30`}
                    >
                      <span
                        className={`text-xl ${
                          group.color === "violet" ? "text-violet-400" : "text-cyan-400"
                        }`}
                      >
                        {iconMap[skill] ?? defaultIcon(group.color)}
                      </span>
                      <span className="text-slate-400 text-[11px] text-center leading-tight">
                        {skill}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Certifications strip */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={variants.fadeUp}
        >
          <GlassCard className="p-6">
            <h3 className="font-syne text-base font-bold text-white mb-5">Certifications</h3>
            <motion.div
              className="flex flex-wrap gap-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }}
            >
              {certifications.map((cert) => (
                <motion.span
                  key={cert.name}
                  variants={variants.popIn}
                  className="px-3 py-1.5 rounded-full bg-gradient-to-r from-violet-500/10 to-cyan-500/10 border border-violet-500/20 text-slate-300 text-xs font-medium cursor-default hover:border-violet-500/40 transition-colors"
                  title={`${cert.full} — ${cert.issuer}${cert.date ? ` (${cert.date})` : ""}`}
                >
                  {cert.name}
                </motion.span>
              ))}
            </motion.div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
