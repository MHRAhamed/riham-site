import type { Metadata } from "next";
import { Syne, Inter } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MHR Ahamed | Cybersecurity & Full-Stack Developer",
  description:
    "Portfolio of MHR Ahamed — Cybersecurity Researcher, AI Enthusiast, and Full-Stack Developer based in Sri Lanka.",
  keywords: ["Cybersecurity", "Full-Stack Developer", "AI", "Sri Lanka", "MHR Ahamed"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${syne.variable} ${inter.variable} bg-[#030014] text-white antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
