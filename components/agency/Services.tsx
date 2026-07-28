"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"

const services = [
  {
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></svg>,
    title: "Web Design",
    description: "Pixel-perfect interfaces built to convert. We craft immersive, brand-driven designs that captivate users from the first second.",
    features: ["UI/UX Design", "Design Systems", "Prototyping", "Brand Identity"],
  },
  {
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>,
    title: "Web Development",
    description: "Engineered for speed and scale. We build with Next.js, React, and modern stacks that deliver sub-second load times.",
    features: ["Next.js / React", "API Integration", "CMS & Commerce", "Performance"],
  },
  {
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></svg>,
    title: "Conversion Optimization",
    description: "Data-driven growth strategies that turn visitors into customers. A/B testing, funnel analysis, and continuous iteration.",
    features: ["A/B Testing", "Funnel Analysis", "Heat Mapping", "Landing Pages"],
  },
  {
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /><path d="M2 12h20" /></svg>,
    title: "Branding",
    description: "Build a brand that commands attention. From logo to full visual system — cohesive, memorable, and built to last.",
    features: ["Logo Design", "Visual Identity", "Guidelines", "Motion Design"],
  },
]

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="neon-border relative rounded-2xl p-6 flex flex-col gap-5 cursor-default"
      style={{
        background: hovered ? "rgba(6,18,9,0.95)" : "rgba(6,18,9,0.5)",
        border: `1px solid ${hovered ? "rgba(0,255,136,0.22)" : "rgba(0,255,136,0.07)"}`,
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered ? "0 0 30px rgba(0,255,136,0.07), 0 20px 60px rgba(0,0,0,0.4)" : "none",
        transition: "all 0.35s cubic-bezier(0.22,1,0.36,1)",
      }}
    >
      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center"
        style={{
          background: hovered ? "rgba(0,255,136,0.12)" : "rgba(0,255,136,0.06)",
          color: hovered ? "#00ff88" : "rgba(0,255,136,0.5)",
          boxShadow: hovered ? "0 0 20px rgba(0,255,136,0.15)" : "none",
          transition: "all 0.3s ease",
        }}
      >
        {service.icon}
      </div>

      {/* Text */}
      <div>
        <h3 className="text-base font-bold mb-2" style={{ color: hovered ? "#e8f5e9" : "rgba(232,245,233,0.8)", transition: "color 0.3s" }}>
          {service.title}
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "rgba(232,245,233,0.4)" }}>
          {service.description}
        </p>
      </div>

      {/* Feature tags */}
      <div className="flex flex-wrap gap-2 mt-auto">
        {service.features.map((f) => (
          <span
            key={f}
            className="text-xs px-2.5 py-1 rounded-md font-medium"
            style={{ background: "rgba(0,255,136,0.04)", border: "1px solid rgba(0,255,136,0.09)", color: "rgba(232,245,233,0.4)" }}
          >
            {f}
          </span>
        ))}
      </div>

      {/* Arrow on hover */}
      <motion.div
        initial={false}
        animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : -6 }}
        transition={{ duration: 0.2 }}
        className="absolute top-5 right-5"
        style={{ color: "#00ff88" }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
      </motion.div>
    </motion.div>
  )
}

export default function Services() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section ref={ref} id="services" className="relative py-24" style={{ background: "#020d06" }}>
      <div
        className="absolute left-1/2 top-1/4 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(0,255,136,0.04) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16 gap-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
            <span className="tag-badge">What we do</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-black tracking-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#e8f5e9" }}
          >
            Everything you need to{" "}
            <span className="gradient-text">dominate online</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base max-w-xl"
            style={{ color: "rgba(232,245,233,0.4)" }}
          >
            Full-stack digital solutions, from brand identity to high-performance web applications.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
