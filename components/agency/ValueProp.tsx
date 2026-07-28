"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"

const stats = [
  { value: 120, suffix: "+", label: "Projects delivered", description: "Across 18 industries worldwide" },
  { value: 98, suffix: "%", label: "Client satisfaction", description: "Based on post-project surveys" },
  { value: 4, suffix: "×", label: "Average conversion lift", description: "Measured post-launch vs baseline" },
  { value: 2.1, suffix: "M", label: "Revenue generated", description: "For clients in the last 12 months", prefix: "$" },
]

const pillars = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
    title: "Built for conversion",
    description: "Every pixel placed with purpose. Our designs are psychology-informed and data-driven to maximise your business outcomes.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: "Optimised for speed",
    description: "Sub-second load times, 100 Lighthouse scores, and edge-deployed infrastructure that never keeps users waiting.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
    title: "Designed to scale",
    description: "Modular design systems and clean code architecture that grow with your business without accumulating technical debt.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Future-proof tech",
    description: "Built on Next.js, React, and cutting-edge stacks. Your product stays relevant as the web evolves.",
  },
]

function AnimatedCounter({ value, suffix, prefix = "" }: { value: number; suffix: string; prefix?: string }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const duration = 1800
    const steps = 60
    const increment = value / steps
    let current = 0
    let step = 0

    const timer = setInterval(() => {
      step++
      current = Math.min(value, increment * step)
      setDisplay(current)
      if (step >= steps) clearInterval(timer)
    }, duration / steps)

    return () => clearInterval(timer)
  }, [inView, value])

  const formatted = value % 1 !== 0
    ? display.toFixed(1)
    : Math.round(display).toString()

  return (
    <span ref={ref}>
      {prefix}{formatted}{suffix}
    </span>
  )
}

export default function ValueProp() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section
      ref={ref}
      className="relative py-24 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #020d06 0%, #031608 40%, #020d06 100%)",
      }}
    >
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at top, rgba(0,255,136,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-px mb-24"
          style={{
            background: "rgba(0,255,136,0.08)",
            border: "1px solid rgba(0,255,136,0.08)",
            borderRadius: "16px",
            overflow: "hidden",
          }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
              className="flex flex-col gap-1 p-8"
              style={{ background: "#020d06" }}
            >
              <div
                className="text-3xl md:text-4xl font-black"
                style={{ color: "#00ff88", lineHeight: 1 }}
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
              </div>
              <div className="text-sm font-semibold mt-1" style={{ color: "#e8f5e9" }}>
                {stat.label}
              </div>
              <div className="text-xs" style={{ color: "rgba(232,245,233,0.35)" }}>
                {stat.description}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Pillar section */}
        <div className="flex flex-col items-center text-center mb-14 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="tag-badge">Why choose us</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="font-black tracking-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#e8f5e9" }}
          >
            The unfair advantage your{" "}
            <span className="gradient-text">brand deserves</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.35 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="neon-border relative p-6 rounded-2xl flex flex-col gap-4 group cursor-default"
              style={{
                background: "rgba(6,18,9,0.5)",
                border: "1px solid rgba(0,255,136,0.08)",
              }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{
                  background: "rgba(0,255,136,0.08)",
                  color: "#00ff88",
                }}
              >
                {pillar.icon}
              </div>
              <h3 className="text-base font-bold" style={{ color: "#e8f5e9" }}>
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(232,245,233,0.4)" }}>
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
