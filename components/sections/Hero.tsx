"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Download, FolderOpen } from "lucide-react";
import { personalInfo, stats } from "@/lib/data";
import GlowButton from "@/components/ui/GlowButton";

/* ── Letter-by-letter reveal with glow bloom ── */
function GlowLetters({
  text,
  className,
  startDelay = 0.5,
  color = "violet",
}: {
  text: string;
  className?: string;
  startDelay?: number;
  color?: "violet" | "white";
}) {
  const glowColor =
    color === "violet"
      ? "rgba(139,92,246,0.9)"
      : "rgba(255,255,255,0.6)";

  return (
    <span className={className}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            delay: startDelay + i * 0.055,
            duration: 0.55,
            ease: "easeOut",
          }}
          className="inline-block"
          style={
            char === " "
              ? { minWidth: "0.3em" }
              : { textShadow: `0 0 18px ${glowColor}` }
          }
        >
          {char === " " ? " " : char}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [showScroll, setShowScroll] = useState(true);

  /* Rotate roles every 3 s */
  useEffect(() => {
    const id = setInterval(
      () => setRoleIdx((p) => (p + 1) % personalInfo.roles.length),
      3000
    );
    return () => clearInterval(id);
  }, []);

  /* Hide scroll indicator after first scroll */
  useEffect(() => {
    const hide = () => { if (window.scrollY > 60) setShowScroll(false); };
    window.addEventListener("scroll", hide, { passive: true });
    return () => window.removeEventListener("scroll", hide);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 overflow-hidden"
    >
      {/* ── Background: black → deep purple ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.8, ease: "easeInOut" }}
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(139,92,246,0.18) 0%, transparent 70%), linear-gradient(180deg, #030014 0%, #150828 50%, #030014 100%)",
        }}
      />

      {/* ── Floating orbs ── */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.12, 0.2, 0.12] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full blur-3xl pointer-events-none"
        style={{ background: "rgba(139,92,246,0.15)" }}
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.16, 0.08] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full blur-3xl pointer-events-none"
        style={{ background: "rgba(6,182,212,0.12)" }}
      />

      {/* ── Content ── */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 280 }}
          className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm"
        >
          <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
          Available for opportunities
        </motion.div>

        {/* Name — two lines: initials above, surname below */}
        <h1 className="font-syne font-black mb-5 leading-none tracking-tight flex flex-col items-center gap-1">
          {/* Initials row — M · H · R with dots */}
          <span className="flex items-center gap-2">
            {["M", "H", "R"].map((letter, i) => (
              <span key={letter} className="flex items-center gap-2">
                <motion.span
                  initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ delay: 0.4 + i * 0.14, duration: 0.55, ease: "easeOut" }}
                  className="text-4xl md:text-6xl text-violet-400 tracking-widest"
                  style={{ textShadow: "0 0 22px rgba(139,92,246,0.8)" }}
                >
                  {letter}
                </motion.span>
                {i < 2 && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.55 + i * 0.14 }}
                    className="text-violet-600 text-2xl md:text-3xl font-light"
                  >
                    ·
                  </motion.span>
                )}
              </span>
            ))}
          </span>

          {/* Surname row — large, white */}
          <GlowLetters
            text="Ahamed"
            startDelay={0.9}
            color="white"
            className="text-7xl md:text-9xl text-white"
          />
        </h1>

        {/* Rotating role */}
        <div className="h-10 mb-8 flex items-center justify-center gap-3">
          <AnimatePresence mode="wait">
            <motion.span
              key={roleIdx}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="text-cyan-400 font-syne font-semibold text-lg md:text-xl"
            >
              {personalInfo.roles[roleIdx]}
            </motion.span>
          </AnimatePresence>
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.9, repeat: Infinity }}
            className="text-violet-400 text-xl font-light"
          >
            _
          </motion.span>
        </div>

        {/* Short bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.7 }}
          className="text-slate-400 text-base md:text-lg max-w-2xl leading-relaxed mb-10"
        >
          BIT student at the University of Moratuwa, passionate about Cybersecurity, AI,
          and building impactful software. Based in Ampara, Sri Lanka.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1, type: "spring", stiffness: 260, damping: 20 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          <GlowButton
            onClick={() =>
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <FolderOpen size={16} />
            View Projects
          </GlowButton>
          <GlowButton variant="secondary" href={personalInfo.cvPath}>
            <Download size={16} />
            Download CV
          </GlowButton>
        </motion.div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.4 + i * 0.12, type: "spring", stiffness: 300 }}
              className="glass px-7 py-4 text-center"
            >
              <div
                className="text-2xl font-black font-syne"
                style={{
                  background: "linear-gradient(135deg, #a78bfa, #22d3ee)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {s.value}
              </div>
              <div className="text-xs text-slate-500 mt-1 font-medium">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <AnimatePresence>
        {showScroll && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 3.2 }}
            onClick={() =>
              document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
            }
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-600 hover:text-slate-400 transition-colors"
          >
            <span className="text-[10px] tracking-widest uppercase">Scroll</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown size={18} />
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>
    </section>
  );
}
