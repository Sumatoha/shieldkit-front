"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Button from "@/components/shared/Button";
import ScoreGaugeAnimation from "./ScoreGaugeAnimation";

const avatars = [
  { name: "Dev 1", color: "#0ABF86" },
  { name: "Dev 2", color: "#2563EB" },
  { name: "Dev 3", color: "#7C3AED" },
  { name: "Dev 4", color: "#DB2777" },
  { name: "Dev 5", color: "#EA580C" },
];

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Background subtle gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(10, 191, 134, 0.06) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-ink2 mb-8"
        >
          <span className="inline-block w-2 h-2 rounded-full bg-brand-500" />
          Security toolkit for vibe coders
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-serif text-6xl md:text-7xl lg:text-hero font-normal text-ink leading-[1.05] tracking-tight"
        >
          Ship fast.
          <br />
          Ship{" "}
          <span className="text-brand-500">secure.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 text-lg md:text-xl text-ink2 max-w-2xl mx-auto leading-relaxed"
        >
          The security scanner built for developers who build with AI.
          <br className="hidden md:block" />
          Connect your GitHub. Get your score in 2 minutes.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button size="lg" icon={<ArrowRight size={18} />}>
            Get started — free
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={() =>
              document
                .getElementById("how-it-works")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            See how it works
            <ChevronDown size={16} className="ml-1" />
          </Button>
        </motion.div>

        {/* Score Gauge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16"
        >
          <ScoreGaugeAnimation score={87} size={200} />
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-10 flex items-center justify-center gap-3"
        >
          <div className="flex -space-x-2">
            {avatars.map((a) => (
              <div
                key={a.name}
                className="w-8 h-8 rounded-full border-2 border-surface flex items-center justify-center text-[10px] font-bold text-white"
                style={{ backgroundColor: a.color }}
                aria-label={a.name}
              >
                {a.name.charAt(4)}
              </div>
            ))}
          </div>
          <span className="text-sm text-ink3">
            Trusted by <span className="text-ink2 font-medium">500+</span>{" "}
            developers
          </span>
        </motion.div>
      </div>
    </section>
  );
}
