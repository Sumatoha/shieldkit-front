"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Gauge,
  Sparkles,
  Network,
  KeyRound,
  FileCode2,
  Bell,
} from "lucide-react";
import Card from "@/components/shared/Card";

const features = [
  {
    icon: Gauge,
    title: "Security Score (0–100)",
    description:
      "One number that tells you how secure your project is. Track improvement over time.",
  },
  {
    icon: Sparkles,
    title: "AI Fix Prompts",
    description:
      "Copy-paste fix prompts formatted for Cursor, Claude Code, and other AI tools.",
  },
  {
    icon: Network,
    title: "Dependency Visualization",
    description:
      "Interactive force graph of your dependency tree. See vulnerable packages instantly.",
  },
  {
    icon: KeyRound,
    title: "Secrets Detection",
    description:
      "Catch exposed API keys, database URLs, and service tokens before they hit production.",
  },
  {
    icon: FileCode2,
    title: "CLAUDE.md Rules Generator",
    description:
      "Auto-generate security rules for your CLAUDE.md so AI assistants write safer code.",
  },
  {
    icon: Bell,
    title: "Weekly Monitoring",
    description:
      "Automatic weekly scans with email alerts when new vulnerabilities appear.",
  },
];

export default function Features() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 px-6 bg-surface" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium tracking-wide uppercase text-brand-500 mb-3">
            Features
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-ink">
            Everything you need to ship secure
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card hover className="h-full">
                <div className="w-10 h-10 rounded-lg bg-brand-50 border border-brand-100 flex items-center justify-center mb-4">
                  <feature.icon size={20} className="text-brand-500" />
                </div>
                <h3 className="text-lg font-semibold text-ink mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-ink2 leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
