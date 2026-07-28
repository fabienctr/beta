"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"

export default function CTA() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section
      ref={ref}
      id="contact"
      className="relative py-24 overflow-hidden"
      style={{ background: "#020d06" }}
    >
      {/* Grid bg */}
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />

      {/* Glow */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(0,255,136,0.08) 0%, rgba(0,255,136,0.02) 40%, transparent 70%)",
        }}
      />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl p-12 md:p-16 text-center relative overflow-hidden"
          style={{
            background: "rgba(6,18,9,0.8)",
            border: "1px solid rgba(0,255,136,0.15)",
            backdropFilter: "blur(30px)",
          }}
        >
          {/* Corner accents */}
          <div
            className="absolute top-0 left-0 w-24 h-24 pointer-events-none"
            style={{
              background: "radial-gradient(circle at top left, rgba(0,255,136,0.12) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute bottom-0 right-0 w-24 h-24 pointer-events-none"
            style={{
              background: "radial-gradient(circle at bottom right, rgba(0,255,136,0.08) 0%, transparent 70%)",
            }}
          />

          {/* Scan line */}
          <motion.div
            animate={{ y: ["-100%", "500%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear", repeatDelay: 3 }}
            className="absolute left-0 right-0 h-px pointer-events-none"
            style={{ background: "linear-gradient(90deg, transparent, rgba(0,255,136,0.3), transparent)" }}
          />

          <div className="relative z-10 flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="tag-badge">Ready to start?</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="font-black tracking-tight leading-tight"
              style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#e8f5e9" }}
            >
              Let's build your next{" "}
              <span className="gradient-text">high-performing</span>
              <br />
              website
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-base max-w-lg leading-relaxed"
              style={{ color: "rgba(232,245,233,0.45)" }}
            >
              Join 120+ brands that transformed their digital presence with Nexus Studio.
              First consultation is free.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="flex flex-wrap gap-3 justify-center"
            >
              <a
                href="#"
                className="btn-primary pulse-glow"
                style={{ fontSize: "1rem", padding: "15px 32px" }}
              >
                Start a Project
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href="#"
                className="btn-secondary"
                style={{ fontSize: "1rem", padding: "15px 32px" }}
              >
                Book a call
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.6 1.2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.87-.87a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.5 16.92z" />
                </svg>
              </a>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-6 justify-center mt-2"
            >
              {[
                "No commitment required",
                "Response within 24h",
                "Free consultation",
              ].map((trust) => (
                <div
                  key={trust}
                  className="flex items-center gap-2 text-xs"
                  style={{ color: "rgba(232,245,233,0.35)" }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#00ff88" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {trust}
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
