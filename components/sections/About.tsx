"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Mail, MapPin, Phone, Github, Linkedin } from "lucide-react";
import { personalInfo, education } from "@/lib/data";
import GlassCard from "@/components/ui/GlassCard";
import { variants } from "@/hooks/useScrollReveal";

export default function About() {
  return (
    <section id="about" className="relative py-28 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={variants.fadeUp}
        >
          <span className="text-cyan-400 text-xs font-semibold tracking-widest uppercase">About Me</span>
          <h2 className="font-syne text-4xl md:text-5xl font-bold text-white mt-3">
            Who I{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa, #22d3ee)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Am
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Left — avatar + contact */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={variants.fadeLeft}
          >
            <GlassCard glow="violet" className="p-8 text-center mb-6">
              {/* Avatar */}
              <div
                className="w-32 h-32 mx-auto mb-5 rounded-full overflow-hidden"
                style={{ boxShadow: "0 0 32px rgba(139,92,246,0.5)" }}
              >
                <Image
                  src="/photo.png"
                  alt="MHR Ahamed"
                  width={128}
                  height={128}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
              <h3 className="font-syne text-xl font-bold text-white mb-1">{personalInfo.name}</h3>
              <p className="text-cyan-400 text-xs mb-6 font-medium">{personalInfo.title}</p>

              {/* Contact details */}
              <div className="space-y-3 text-sm text-slate-400 text-left">
                {[
                  { Icon: Mail, value: personalInfo.email, href: `mailto:${personalInfo.email}` },
                  { Icon: Phone, value: personalInfo.phone },
                  { Icon: MapPin, value: personalInfo.location },
                ].map(({ Icon, value, href }) => (
                  <div key={value} className="flex items-center gap-3">
                    <Icon size={13} className="text-violet-400 shrink-0" />
                    {href ? (
                      <a href={href} className="hover:text-white transition-colors truncate">
                        {value}
                      </a>
                    ) : (
                      <span>{value}</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div className="flex justify-center gap-3 mt-6">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-violet-500/40 transition-all text-xs"
                >
                  <Github size={13} />
                  {personalInfo.githubName}
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-500/40 transition-all text-xs"
                >
                  <Linkedin size={13} />
                  {personalInfo.linkedinName}
                </a>
              </div>
            </GlassCard>
          </motion.div>

          {/* Right — bio + education */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={variants.fadeRight}
            className="space-y-6"
          >
            {/* Bio */}
            <GlassCard className="p-7">
              <h3 className="font-syne text-base font-bold text-white mb-3">Professional Summary</h3>
              <p className="text-slate-400 leading-relaxed text-sm">{personalInfo.bio}</p>
            </GlassCard>

            {/* Education */}
            <GlassCard glow="cyan" className="p-7">
              <h3 className="font-syne text-base font-bold text-white mb-5">Education</h3>
              <div className="space-y-4">
                {education.map((edu, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, ease: "easeOut" }}
                    className="flex gap-3"
                  >
                    <span className="text-base mt-0.5 shrink-0">{edu.icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-white leading-snug">{edu.degree}</p>
                      <p className="text-xs text-violet-400 mt-0.5">{edu.institution}</p>
                      <p className="text-xs text-slate-500">{edu.period}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
