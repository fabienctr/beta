"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"

const clients = [
  { name: "Vercel", abbr: "V" },
  { name: "Stripe", abbr: "S" },
  { name: "Linear", abbr: "L" },
  { name: "Notion", abbr: "N" },
  { name: "Figma", abbr: "Fi" },
  { name: "Framer", abbr: "Fr" },
  { name: "Supabase", abbr: "Sb" },
  { name: "Loom", abbr: "Lo" },
  { name: "Clerk", abbr: "Cl" },
  { name: "Planetscale", abbr: "Ps" },
]

function LogoItem({ name, abbr }: { name: string; abbr: string }) {
  return (
    <div className="flex items-center gap-2.5 px-6 py-2 group cursor-default select-none" style={{ flex: "0 0 auto" }}>
      <div
        className="w-7 h-7 rounded-md flex items-center justify-center text-xs font-bold"
        style={{
          background: "rgba(0,255,136,0.05)",
          border: "1px solid rgba(0,255,136,0.08)",
          color: "rgba(232,245,233,0.25)",
          transition: "all 0.3s",
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLElement
          el.style.color = "#00ff88"
          el.style.borderColor = "rgba(0,255,136,0.3)"
          el.style.background = "rgba(0,255,136,0.08)"
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLElement
          el.style.color = "rgba(232,245,233,0.25)"
          el.style.borderColor = "rgba(0,255,136,0.08)"
          el.style.background = "rgba(0,255,136,0.05)"
        }}
      >
        {abbr}
      </div>
      <span className="text-sm font-semibold tracking-tight" style={{ color: "rgba(232,245,233,0.2)", transition: "color 0.3s" }}>
        {name}
      </span>
    </div>
  )
}

export default function ClientLogos() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <section className="relative py-14 overflow-hidden" style={{ background: "#020d06" }}>
      <div className="hr-glow mb-12 mx-auto" style={{ maxWidth: "80rem", marginLeft: "auto", marginRight: "auto" }} />

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: "rgba(232,245,233,0.25)" }}>
          Trusted by teams at world-class companies
        </p>
      </motion.div>

      {/* Gradient masks */}
      <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none" style={{ background: "linear-gradient(to right, #020d06 0%, transparent 100%)" }} />
      <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none" style={{ background: "linear-gradient(to left, #020d06 0%, transparent 100%)" }} />

      <div className="overflow-hidden">
        <div className="marquee-track">
          {[...clients, ...clients].map((c, i) => (
            <LogoItem key={`${c.name}-${i}`} name={c.name} abbr={c.abbr} />
          ))}
        </div>
      </div>

      <div className="hr-glow mt-12 mx-auto" style={{ maxWidth: "80rem", marginLeft: "auto", marginRight: "auto" }} />
    </section>
  )
}
