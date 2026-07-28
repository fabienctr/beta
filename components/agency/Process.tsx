"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"

const steps = [
  {
    num: "01",
    title: "Strategy",
    description: "Deep-dive into your goals, audience, and competitive landscape to build a laser-focused digital strategy.",
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5M2 12l10 5 10-5" /></svg>,
    tags: ["Discovery", "Research", "Goals"],
  },
  {
    num: "02",
    title: "Design",
    description: "Pixel-perfect UI/UX that guides users toward conversion. Every element placed with intent and tested for impact.",
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="3" /><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" /></svg>,
    tags: ["UI/UX", "Prototyping", "Testing"],
  },
  {
    num: "03",
    title: "Development",
    description: "Clean, scalable code on cutting-edge stacks. Lightning-fast performance engineered from the ground up.",
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>,
    tags: ["React", "Next.js", "APIs"],
  },
  {
    num: "04",
    title: "Launch & Growth",
    description: "Deploy with confidence. Post-launch analytics, A/B testing, and ongoing optimizations to keep scaling.",
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>,
    tags: ["Deploy", "Analytics", "Optimize"],
  },
]

export default function Process() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section
      ref={ref}
      id="process"
      className="relative py-24 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #020d06 0%, #031608 50%, #020d06 100%)" }}
    >
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(0,255,136,0.04) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-20 gap-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
            <span className="tag-badge">How we work</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-black tracking-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#e8f5e9" }}
          >
            A proven process for{" "}
            <span className="gradient-text">exceptional results</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base max-w-xl"
            style={{ color: "rgba(232,245,233,0.4)" }}
          >
            Four focused phases that take your project from idea to a thriving digital product.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
          {/* Connecting line (desktop) */}
          <div
            className="absolute top-10 left-[12.5%] right-[12.5%] h-px hidden lg:block pointer-events-none"
            style={{ background: "rgba(0,255,136,0.08)" }}
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
              className="absolute inset-0 origin-left"
              style={{ background: "linear-gradient(90deg, rgba(0,255,136,0.4), rgba(0,255,136,0.1))" }}
            />
            {/* Moving dot */}
            {inView && (
              <motion.div
                animate={{ x: ["0%", "100%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
                style={{
                  position: "absolute",
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "#00ff88",
                  boxShadow: "0 0 8px #00ff88",
                  left: 0,
                }}
              />
            )}
          </div>

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-2xl p-6 flex flex-col gap-4 group cursor-default"
              style={{
                background: "rgba(6,18,9,0.6)",
                border: "1px solid rgba(0,255,136,0.09)",
              }}
            >
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ border: "1px solid rgba(0,255,136,0.2)", background: "rgba(0,255,136,0.01)" }}
              />

              <div className="flex items-center justify-between relative z-10">
                <span className="font-black text-3xl leading-none" style={{ color: "rgba(0,255,136,0.12)" }}>
                  {step.num}
                </span>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,255,136,0.08)", color: "#00ff88" }}>
                  {step.icon}
                </div>
              </div>

              <h3 className="text-base font-bold relative z-10" style={{ color: "#e8f5e9" }}>{step.title}</h3>
              <p className="text-xs leading-relaxed relative z-10" style={{ color: "rgba(232,245,233,0.38)" }}>{step.description}</p>

              <div className="flex flex-wrap gap-1.5 relative z-10">
                {step.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-0.5 rounded-md"
                    style={{
                      background: "rgba(0,255,136,0.05)",
                      color: "rgba(0,255,136,0.55)",
                      border: "1px solid rgba(0,255,136,0.09)",
                      fontSize: "0.65rem",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
