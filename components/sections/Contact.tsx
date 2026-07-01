"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { Send, CheckCircle, Mail, Github, Linkedin } from "lucide-react";
import { personalInfo } from "@/lib/data";
import GlassCard from "@/components/ui/GlassCard";
import GlowButton from "@/components/ui/GlowButton";
import { variants } from "@/hooks/useScrollReveal";

type FormData = { name: string; email: string; message: string };

const inputCls =
  "w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.07] transition-all";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setSending(true);
    /* Replace this with a real email API (e.g. Resend) */
    await new Promise((r) => setTimeout(r, 1400));
    console.log("Form submitted:", data);
    setSending(false);
    setSent(true);
    reset();
  };

  return (
    <section id="contact" className="relative py-28 px-6">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={variants.fadeUp}
        >
          <span className="text-cyan-400 text-xs font-semibold tracking-widest uppercase">Get In Touch</span>
          <h2 className="font-syne text-4xl md:text-5xl font-bold text-white mt-3">
            Contact{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa, #22d3ee)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Me
            </span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-lg mx-auto text-sm">
            Open to collaboration, internship opportunities, or just a conversation about tech.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8">

          {/* Contact links */}
          <motion.div
            className="md:col-span-2 space-y-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={variants.fadeLeft}
          >
            {[
              {
                icon: <Mail size={16} />,
                label: "Email",
                value: personalInfo.email,
                href: `mailto:${personalInfo.email}`,
              },
              {
                icon: <Github size={16} />,
                label: "GitHub",
                value: personalInfo.githubName,
                href: personalInfo.github,
              },
              {
                icon: <Linkedin size={16} />,
                label: "LinkedIn",
                value: personalInfo.linkedinName,
                href: personalInfo.linkedin,
              },
            ].map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("mailto") ? "_self" : "_blank"}
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-violet-500/30 transition-all group"
              >
                <span className="text-violet-400 group-hover:text-violet-300 transition-colors">
                  {item.icon}
                </span>
                <div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider">{item.label}</div>
                  <div className="text-sm text-slate-300 group-hover:text-white transition-colors">
                    {item.value}
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div
            className="md:col-span-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={variants.fadeRight}
          >
            <GlassCard glow="violet" className="p-8">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 280, delay: 0.15 }}
                    >
                      <CheckCircle size={52} className="text-cyan-400 mb-4" />
                    </motion.div>
                    <h3 className="font-syne text-xl font-bold text-white mb-2">Message Sent!</h3>
                    <p className="text-slate-400 text-sm mb-6">I&apos;ll get back to you as soon as possible.</p>
                    <GlowButton variant="secondary" onClick={() => setSent(false)}>
                      Send Another
                    </GlowButton>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                  >
                    <div>
                      <label className="block text-xs text-slate-400 mb-2 uppercase tracking-wider">
                        Name
                      </label>
                      <input
                        {...register("name", { required: "Name is required" })}
                        className={inputCls}
                        placeholder="Your name"
                      />
                      {errors.name && (
                        <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs text-slate-400 mb-2 uppercase tracking-wider">
                        Email
                      </label>
                      <input
                        {...register("email", {
                          required: "Email is required",
                          pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email address" },
                        })}
                        className={inputCls}
                        placeholder="your@email.com"
                      />
                      {errors.email && (
                        <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs text-slate-400 mb-2 uppercase tracking-wider">
                        Message
                      </label>
                      <textarea
                        {...register("message", { required: "Message is required" })}
                        rows={5}
                        className={`${inputCls} resize-none`}
                        placeholder="Your message..."
                      />
                      {errors.message && (
                        <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>
                      )}
                    </div>

                    <GlowButton type="submit" disabled={sending} className="w-full">
                      {sending ? (
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
                          className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full block"
                        />
                      ) : (
                        <Send size={15} />
                      )}
                      {sending ? "Sending…" : "Send Message"}
                    </GlowButton>
                  </motion.form>
                )}
              </AnimatePresence>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
