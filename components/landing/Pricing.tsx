"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Check } from "lucide-react";
import Button from "@/components/shared/Button";
import Card from "@/components/shared/Card";
import { cn } from "@/lib/utils";

interface PlanFeature {
  text: string;
  included: boolean;
}

interface Plan {
  name: string;
  price: { monthly: number; annual: number };
  description: string;
  features: PlanFeature[];
  cta: string;
  highlighted?: boolean;
}

const plans: Plan[] = [
  {
    name: "Free",
    price: { monthly: 0, annual: 0 },
    description: "For trying it out",
    features: [
      { text: "1 repository", included: true },
      { text: "3 scans / month", included: true },
      { text: "3 fix prompts / month", included: true },
      { text: "Security score", included: true },
      { text: "Dependency graph", included: true },
      { text: "Weekly monitoring", included: false },
      { text: "CLAUDE.md generator", included: false },
      { text: "Export reports", included: false },
    ],
    cta: "Get started",
  },
  {
    name: "Pro",
    price: { monthly: 19, annual: 16 },
    description: "For indie developers",
    features: [
      { text: "10 repositories", included: true },
      { text: "Unlimited scans", included: true },
      { text: "Unlimited fix prompts", included: true },
      { text: "Security score", included: true },
      { text: "Dependency graph", included: true },
      { text: "Weekly monitoring", included: true },
      { text: "CLAUDE.md generator", included: true },
      { text: "Export reports", included: true },
    ],
    cta: "Start free trial",
    highlighted: true,
  },
  {
    name: "Team",
    price: { monthly: 49, annual: 41 },
    description: "For small teams",
    features: [
      { text: "50 repositories", included: true },
      { text: "Unlimited scans", included: true },
      { text: "Unlimited fix prompts", included: true },
      { text: "Security score", included: true },
      { text: "Dependency graph", included: true },
      { text: "Weekly monitoring", included: true },
      { text: "CLAUDE.md generator", included: true },
      { text: "Export reports + PDF", included: true },
    ],
    cta: "Start free trial",
  },
];

export default function Pricing() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-24 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-medium tracking-wide uppercase text-brand-500 mb-3">
            Pricing
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-ink">
            Simple, transparent pricing
          </h2>

          {/* Toggle */}
          <div className="mt-8 inline-flex items-center gap-3 bg-bg rounded-full p-1 border border-border">
            <button
              onClick={() => setAnnual(false)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-colors",
                !annual
                  ? "bg-surface text-ink shadow-sm"
                  : "text-ink3 hover:text-ink2"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-colors",
                annual
                  ? "bg-surface text-ink shadow-sm"
                  : "text-ink3 hover:text-ink2"
              )}
            >
              Annual{" "}
              <span className="text-brand-500 text-xs font-semibold">
                save 17%
              </span>
            </button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card
                className={cn(
                  "h-full flex flex-col relative",
                  plan.highlighted &&
                    "border-brand-500 shadow-md ring-1 ring-brand-500/20"
                )}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Most popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-ink">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-ink3 mt-1">{plan.description}</p>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="score-font text-4xl text-ink">
                      ${annual ? plan.price.annual : plan.price.monthly}
                    </span>
                    {plan.price.monthly > 0 && (
                      <span className="text-sm text-ink3">/mo</span>
                    )}
                  </div>
                </div>

                <ul className="space-y-3 flex-1 mb-8">
                  {plan.features.map((feature) => (
                    <li
                      key={feature.text}
                      className={cn(
                        "flex items-center gap-2.5 text-sm",
                        feature.included ? "text-ink" : "text-ink3"
                      )}
                    >
                      <Check
                        size={16}
                        className={
                          feature.included
                            ? "text-brand-500 shrink-0"
                            : "text-ink3/40 shrink-0"
                        }
                      />
                      {feature.text}
                    </li>
                  ))}
                </ul>

                <Button
                  variant={plan.highlighted ? "primary" : "secondary"}
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* One-time audit */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-8"
        >
          <Card className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-ink">
                One-time security audit
              </h3>
              <p className="text-sm text-ink2 mt-1">
                Full scan + detailed report + prioritized fix prompts for a
                single repo.{" "}
                <span className="score-font text-ink font-bold">$29</span>
              </p>
            </div>
            <Button variant="secondary" className="shrink-0">
              Buy audit
            </Button>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
