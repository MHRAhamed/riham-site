"use client";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  glow?: "violet" | "cyan" | "none";
  children: React.ReactNode;
  className?: string;
}

export default function GlassCard({
  children,
  className,
  glow = "none",
  ...props
}: GlassCardProps) {
  const glowClass =
    glow === "violet"
      ? "hover:shadow-[0_0_32px_rgba(139,92,246,0.3)] hover:border-violet-500/30"
      : glow === "cyan"
      ? "hover:shadow-[0_0_32px_rgba(6,182,212,0.3)] hover:border-cyan-500/30"
      : "";

  return (
    <motion.div
      className={cn(
        "bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl transition-all duration-300",
        glowClass,
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
