"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const services = [
  {
    icon: "/assets/icon-ai-agents.svg",
    title: "AI Agents",
    description:
      "Deploy a team of specialist AI agents that handle research, content, outreach, and ops — autonomously, daily.",
    accent: "#4F46E5",
  },
  {
    icon: "/assets/icon-workflow-automation.svg",
    title: "Workflow Automation",
    description:
      "Connect your tools. Automate the patterns. Let your team focus on the work that actually requires them.",
    accent: "#06B6D4",
  },
  {
    icon: "/assets/icon-chatbots.svg",
    title: "Chatbots & AI Assistants",
    description:
      "Customer-facing AI that knows your business, handles repetitive inquiries, and escalates what matters.",
    accent: "#7C3AED",
  },
  {
    icon: "/assets/icon-ai-strategy.svg",
    title: "AI Strategy",
    description:
      "Before you build anything: a clear map of what to automate, what to leave alone, and why.",
    accent: "#4F46E5",
  },
  {
    icon: "/assets/icon-ai-software-dev.svg",
    title: "AI-Powered Software",
    description:
      "Custom applications with AI built in from the start — not bolted on afterwards.",
    accent: "#06B6D4",
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="relative py-28 px-4 sm:px-6">
      {/* Pattern background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: "url('/assets/bg-pattern-tile.svg')",
          backgroundRepeat: "repeat",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#4F46E5]/30 bg-[#4F46E5]/08 text-[#4F46E5] text-xs font-semibold tracking-wide mb-5">
            What We Build
          </div>
          <h2
            style={{ fontFamily: "var(--font-jakarta)" }}
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
          >
            Five ways we save your team{" "}
            <span className="text-gradient">20 hours a week.</span>
          </h2>
          <p className="text-[#64748B] text-lg max-w-2xl mx-auto">
            Each service targets a specific category of manual, repetitive work.
            We build the system. You keep the time.
          </p>
        </motion.div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative p-6 rounded-2xl bg-[#12122a] border border-[#1e1e3a] hover:border-opacity-100 transition-all duration-300 hover:-translate-y-1 cursor-default"
              style={{ ["--accent" as string]: service.accent }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${service.accent}15 0%, transparent 70%)`,
                }}
              />

              {/* Top border accent on hover */}
              <div
                className="absolute top-0 left-6 right-6 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: service.accent }}
              />

              <div className="relative">
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: `${service.accent}18` }}
                >
                  <Image
                    src={service.icon}
                    width={32}
                    height={32}
                    alt={service.title}
                    className="w-8 h-8"
                  />
                </div>

                <h3
                  style={{ fontFamily: "var(--font-jakarta)" }}
                  className="text-lg font-bold text-white mb-3"
                >
                  {service.title}
                </h3>
                <p className="text-[#64748B] text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}

          {/* CTA card */}
          <motion.a
            href="#cta"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="group relative p-6 rounded-2xl border border-dashed border-[#4F46E5]/30 hover:border-[#4F46E5]/60 bg-[#4F46E5]/05 hover:bg-[#4F46E5]/10 transition-all duration-300 flex flex-col items-center justify-center text-center gap-3 hover:-translate-y-1"
          >
            <div className="w-14 h-14 rounded-xl bg-[#4F46E5]/20 flex items-center justify-center text-2xl">
              →
            </div>
            <div>
              <div
                style={{ fontFamily: "var(--font-jakarta)" }}
                className="text-lg font-bold text-[#4F46E5] mb-1"
              >
                Not sure where to start?
              </div>
              <p className="text-[#64748B] text-sm">
                Book a 20-min workflow audit. We&apos;ll find the highest-impact
                automation in your business.
              </p>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
