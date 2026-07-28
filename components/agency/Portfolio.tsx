"use client"

import { useState } from "react"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const projects = [
  {
    id: 1,
    title: "Helix Finance",
    category: "Fintech · Web App",
    description: "Complete rebrand and web app for a next-gen crypto portfolio tracker.",
    tags: ["Next.js", "Framer Motion", "Stripe"],
    color: "#00ff88",
    stat: "+312% signups",
    bg: "linear-gradient(135deg, #031608 0%, #062010 100%)",
    accent: "rgba(0,255,136,0.15)",
  },
  {
    id: 2,
    title: "Orion SaaS",
    category: "B2B · Marketing Site",
    description: "High-converting landing page for an AI-powered sales intelligence tool.",
    tags: ["React", "GSAP", "Webflow"],
    color: "#00e87a",
    stat: "4.2× conversion rate",
    bg: "linear-gradient(135deg, #031008 0%, #041a0e 100%)",
    accent: "rgba(0,232,122,0.12)",
  },
  {
    id: 3,
    title: "Aether Studio",
    category: "Creative · Portfolio",
    description: "Award-winning portfolio for a leading 3D motion design studio.",
    tags: ["Three.js", "GSAP", "Next.js"],
    color: "#7fffcd",
    stat: "Awwwards SOTD",
    bg: "linear-gradient(135deg, #031410 0%, #052018 100%)",
    accent: "rgba(127,255,205,0.1)",
  },
  {
    id: 4,
    title: "Pulse Health",
    category: "MedTech · Landing Page",
    description: "Patient-first design for a telehealth startup, launching in 12 markets.",
    tags: ["Next.js", "TailwindCSS", "Figma"],
    color: "#00ffaa",
    stat: "+67% bookings",
    bg: "linear-gradient(135deg, #021008 0%, #031808 100%)",
    accent: "rgba(0,255,170,0.1)",
  },
  {
    id: 5,
    title: "Nova Commerce",
    category: "E-commerce · Store",
    description: "Premium fashion e-commerce with immersive product storytelling.",
    tags: ["Shopify", "React", "Motion"],
    color: "#00cc6a",
    stat: "+89% AOV",
    bg: "linear-gradient(135deg, #021208 0%, #041c0c 100%)",
    accent: "rgba(0,204,106,0.1)",
  },
  {
    id: 6,
    title: "Zenith AI",
    category: "AI · SaaS Platform",
    description: "Full product design for a generative AI platform from zero to launch.",
    tags: ["React", "Python API", "Framer"],
    color: "#a3ffce",
    stat: "$2.4M raised",
    bg: "linear-gradient(135deg, #031508 0%, #052212 100%)",
    accent: "rgba(163,255,206,0.08)",
  },
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-2xl overflow-hidden cursor-default group"
      style={{
        background: project.bg,
        border: `1px solid ${hovered ? project.color + "40" : "rgba(0,255,136,0.08)"}`,
        transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
        transform: hovered ? "translateY(-6px) scale(1.01)" : "translateY(0) scale(1)",
        boxShadow: hovered
          ? `0 0 40px ${project.accent}, 0 20px 60px rgba(0,0,0,0.5)`
          : "0 4px 20px rgba(0,0,0,0.2)",
      }}
    >
      {/* Mock UI thumbnail */}
      <div
        className="h-44 relative overflow-hidden"
        style={{ background: project.accent, borderBottom: "1px solid rgba(255,255,255,0.04)" }}
      >
        {/* Fake browser chrome */}
        <div
          className="absolute top-3 left-3 right-3 h-7 rounded-lg flex items-center gap-1.5 px-3"
          style={{ background: "rgba(2,13,6,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div className="w-2 h-2 rounded-full" style={{ background: "rgba(255,255,255,0.15)" }} />
          <div className="w-2 h-2 rounded-full" style={{ background: "rgba(255,255,255,0.15)" }} />
          <div className="w-2 h-2 rounded-full" style={{ background: "rgba(255,255,255,0.15)" }} />
          <div
            className="flex-1 h-3 ml-1 rounded-sm"
            style={{ background: "rgba(255,255,255,0.06)" }}
          />
        </div>
        {/* Content blocks */}
        <div className="absolute top-14 left-4 right-4 space-y-2">
          <div className="h-4 rounded-md w-3/4" style={{ background: `${project.color}20` }} />
          <div className="h-2.5 rounded-md w-full" style={{ background: "rgba(255,255,255,0.05)" }} />
          <div className="h-2.5 rounded-md w-2/3" style={{ background: "rgba(255,255,255,0.04)" }} />
          <div className="flex gap-2 mt-3">
            <div className="h-6 w-16 rounded-md" style={{ background: `${project.color}30` }} />
            <div className="h-6 w-20 rounded-md" style={{ background: "rgba(255,255,255,0.05)" }} />
          </div>
        </div>
        {/* Glow overlay on hover */}
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(ellipse at center, ${project.accent} 0%, transparent 70%)`,
            opacity: hovered ? 1 : 0,
          }}
        />
        {/* Stat badge */}
        <motion.div
          initial={false}
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 8 }}
          transition={{ duration: 0.25 }}
          className="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-xs font-bold"
          style={{
            background: "rgba(2,13,6,0.9)",
            border: `1px solid ${project.color}40`,
            color: project.color,
          }}
        >
          {project.stat}
        </motion.div>
      </div>

      {/* Info */}
      <div className="p-5">
        <div
          className="text-xs font-medium mb-2"
          style={{ color: "rgba(232,245,233,0.35)", letterSpacing: "0.05em" }}
        >
          {project.category}
        </div>
        <h3
          className="text-base font-bold mb-2 transition-colors duration-300"
          style={{ color: hovered ? project.color : "#e8f5e9" }}
        >
          {project.title}
        </h3>
        <p className="text-xs leading-relaxed mb-4" style={{ color: "rgba(232,245,233,0.4)" }}>
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 rounded-md"
              style={{
                background: "rgba(0,255,136,0.05)",
                border: "1px solid rgba(0,255,136,0.1)",
                color: "rgba(232,245,233,0.4)",
                fontSize: "0.65rem",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Portfolio() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section ref={ref} id="portfolio" className="relative py-24" style={{ background: "#020d06" }}>
      <div
        className="absolute inset-0 grid-bg opacity-40 pointer-events-none"
      />
      <div
        className="absolute left-1/2 bottom-1/3 -translate-x-1/2 w-[700px] h-[400px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(0,255,136,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="flex flex-col gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <span className="tag-badge">Our work</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-black tracking-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#e8f5e9" }}
            >
              Projects that{" "}
              <span className="gradient-text">move the needle</span>
            </motion.h2>
          </div>
          <motion.a
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            href="#"
            className="btn-secondary self-start md:self-auto flex-shrink-0"
            style={{ whiteSpace: "nowrap" }}
          >
            View all projects
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
