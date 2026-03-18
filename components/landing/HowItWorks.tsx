"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GitBranch, Scan, Sparkles } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: GitBranch,
    title: "Connect GitHub",
    description:
      "One click to connect your repo. We support public and private repositories with granular permissions.",
  },
  {
    number: "02",
    icon: Scan,
    title: "Auto-scan",
    description:
      "We scan for secrets, vulnerable dependencies, code issues, and misconfigurations. Results in under 60 seconds.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Get fix prompts",
    description:
      "Copy AI-generated fix prompts directly into Cursor, Claude Code, or any AI assistant. One click to fix.",
  },
];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" className="py-24 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium tracking-wide uppercase text-brand-500 mb-3">
            How it works
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-ink">
            Three steps to secure code
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative"
            >
              {/* Connector line on desktop */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[calc(50%+40px)] right-[calc(-50%+40px)] h-px bg-border" />
              )}

              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-2xl bg-brand-50 border border-brand-100 flex items-center justify-center mb-6">
                  <step.icon size={32} className="text-brand-500" />
                </div>
                <span className="text-xs font-medium tracking-widest uppercase text-ink3 mb-2">
                  Step {step.number}
                </span>
                <h3 className="text-xl font-semibold text-ink mb-3">
                  {step.title}
                </h3>
                <p className="text-ink2 leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
