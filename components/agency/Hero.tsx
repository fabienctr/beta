"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"

function HeroVisual() {
  return (
    <div className="relative w-full max-w-lg h-[420px] mx-auto select-none">
      {/* Orbit ring */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full pointer-events-none"
        style={{ border: "1px dashed rgba(0,255,136,0.08)" }}
      />

      {/* Central glow */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(0,255,136,0.12) 0%, rgba(0,255,136,0.02) 50%, transparent 70%)",
          boxShadow: "0 0 80px rgba(0,255,136,0.1), 0 0 160px rgba(0,255,136,0.04)",
        }}
      />

      {/* Dashboard card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-60 rounded-2xl overflow-hidden"
        style={{
          background: "rgba(6,18,9,0.92)",
          border: "1px solid rgba(0,255,136,0.2)",
          boxShadow: "0 0 40px rgba(0,255,136,0.08), 0 20px 60px rgba(0,0,0,0.5)",
          animation: "float 5s ease-in-out infinite",
        }}
      >
        {/* Browser chrome */}
        <div className="flex items-center gap-1.5 px-4 py-3" style={{ borderBottom: "1px solid rgba(0,255,136,0.08)" }}>
          <div className="w-2 h-2 rounded-full" style={{ background: "#ff5f57" }} />
          <div className="w-2 h-2 rounded-full" style={{ background: "#febc2e" }} />
          <div className="w-2 h-2 rounded-full" style={{ background: "#28c840" }} />
          <div className="flex-1 h-4 ml-2 rounded" style={{ background: "rgba(0,255,136,0.06)" }} />
        </div>
        {/* Content */}
        <div className="p-4 space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(0,255,136,0.1)" }}>
              <div className="w-3 h-3 rounded-sm" style={{ background: "#00ff88" }} />
            </div>
            <div className="flex-1">
              <div className="h-2 rounded-full w-20 mb-1.5" style={{ background: "rgba(232,245,233,0.15)" }} />
              <div className="h-1.5 rounded-full w-14" style={{ background: "rgba(232,245,233,0.08)" }} />
            </div>
            <div className="text-xs font-bold px-2 py-1 rounded-md" style={{ background: "rgba(0,255,136,0.15)", color: "#00ff88" }}>+24%</div>
          </div>
          {/* Chart */}
          <div className="rounded-lg p-3" style={{ background: "rgba(0,255,136,0.04)", border: "1px solid rgba(0,255,136,0.06)" }}>
            <div className="flex items-end gap-1 h-12">
              {[3, 5, 4, 7, 5, 8, 6, 9, 7, 10, 8, 12].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: 0.9 + i * 0.04, duration: 0.4, ease: "easeOut" }}
                  style={{
                    flex: 1,
                    height: `${h * 4}px`,
                    background: i === 11 ? "#00ff88" : `rgba(0,255,136,${0.15 + i * 0.04})`,
                    borderRadius: "2px",
                    transformOrigin: "bottom",
                    boxShadow: i === 11 ? "0 0 8px rgba(0,255,136,0.6)" : "none",
                  }}
                />
              ))}
            </div>
          </div>
          {/* Stats row */}
          <div className="grid grid-cols-3 gap-2">
            {[{ label: "Conv.", value: "4.8%" }, { label: "Score", value: "100" }, { label: "Users", value: "12k" }].map((s) => (
              <div key={s.label} className="rounded-lg p-2 text-center" style={{ background: "rgba(0,255,136,0.04)" }}>
                <div className="text-sm font-bold" style={{ color: "#00ff88" }}>{s.value}</div>
                <div style={{ color: "rgba(232,245,233,0.35)", fontSize: "0.6rem" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Floating card: launched */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="absolute glass rounded-xl p-3"
        style={{ top: "10%", right: "2%", width: "136px", animation: "float 5s ease-in-out 1.5s infinite" }}
      >
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(0,255,136,0.15)" }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#00ff88" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
          </div>
          <div>
            <div className="font-semibold" style={{ color: "#e8f5e9", fontSize: "0.65rem" }}>Site launched!</div>
            <div style={{ color: "rgba(232,245,233,0.4)", fontSize: "0.6rem" }}>2 mins ago</div>
          </div>
        </div>
      </motion.div>

      {/* Floating card: perf score */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        className="absolute glass rounded-xl p-3 text-center"
        style={{ bottom: "14%", left: "0%", width: "110px", animation: "float 7s ease-in-out 0.8s infinite" }}
      >
        <div className="text-xl font-black" style={{ color: "#00ff88", lineHeight: 1 }}>100</div>
        <div style={{ color: "rgba(232,245,233,0.45)", fontSize: "0.6rem", marginTop: "2px" }}>Perf. Score</div>
        <div className="flex gap-0.5 mt-2 justify-center">
          {[1,2,3,4,5].map(i => (
            <div key={i} className="w-1 h-1 rounded-full" style={{ background: i <= 4 ? "#00ff88" : "rgba(0,255,136,0.2)" }} />
          ))}
        </div>
      </motion.div>

      {/* Floating card: stack */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.3 }}
        className="absolute glass rounded-xl p-3"
        style={{ top: "18%", left: "0%", width: "108px", animation: "float 5s ease-in-out infinite" }}
      >
        <div style={{ color: "rgba(232,245,233,0.4)", fontSize: "0.6rem", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Stack</div>
        {["Next.js", "React", "Tailwind"].map((tech) => (
          <div key={tech} className="flex items-center gap-1.5 py-0.5">
            <div className="w-1 h-1 rounded-full" style={{ background: "#00ff88", boxShadow: "0 0 4px #00ff88" }} />
            <span style={{ color: "#e8f5e9", fontSize: "0.65rem" }}>{tech}</span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const yText = useTransform(scrollYProgress, [0, 1], [0, -80])
  const yVisual = useTransform(scrollYProgress, [0, 1], [0, -40])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const springY = useSpring(yText, { stiffness: 100, damping: 30 })

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "#020d06", paddingTop: "64px" }}
    >
      {/* Grid */}
      <div className="absolute inset-0 grid-bg opacity-70 pointer-events-none" />
      {/* Top radial glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse at top, rgba(0,255,136,0.07) 0%, transparent 70%)" }}
      />
      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #020d06)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-64px)]">

          {/* Left: Text */}
          <motion.div style={{ y: springY, opacity }} className="flex flex-col items-start gap-6 py-16 lg:py-0">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="tag-badge">AI-Powered Web Agency</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-black leading-[1.05] tracking-tight"
              style={{ fontSize: "clamp(2.6rem, 5vw, 4rem)" }}
            >
              <span style={{ color: "#e8f5e9" }}>We build</span>
              <br />
              <span className="gradient-text">high-converting</span>
              <br />
              <span style={{ color: "#e8f5e9" }}>websites for</span>
              <br />
              <span style={{ color: "rgba(232,245,233,0.55)" }}>modern brands</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="text-base leading-relaxed max-w-md"
              style={{ color: "rgba(232,245,233,0.45)" }}
            >
              Design, development, and growth-focused experiences powered by cutting-edge technology.
              From concept to conversion.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              <a href="#contact" className="btn-primary">
                Start a Project
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </a>
              <a href="#portfolio" className="btn-secondary">
                See our work
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
              </a>
            </motion.div>

            {/* Quick stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="flex items-center gap-6 pt-2"
            >
              {[
                { num: "120+", label: "Projects" },
                { num: "98%", label: "Satisfaction" },
                { num: "4×", label: "Conv. lift" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col">
                  <span className="text-xl font-black" style={{ color: "#00ff88", lineHeight: 1 }}>{s.num}</span>
                  <span className="text-xs mt-0.5" style={{ color: "rgba(232,245,233,0.35)" }}>{s.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            style={{ y: yVisual, opacity }}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex items-center justify-center"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs" style={{ color: "rgba(232,245,233,0.25)", letterSpacing: "0.12em" }}>SCROLL</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ width: "1px", height: "28px", background: "linear-gradient(to bottom, rgba(0,255,136,0.5), transparent)" }}
        />
      </motion.div>
    </section>
  )
}
