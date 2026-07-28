"use client"

import { motion } from "framer-motion"

const links = {
  Services: ["Web Design", "Development", "Conversion Opt.", "Branding"],
  Company: ["About", "Blog", "Careers", "Contact"],
  Work: ["Portfolio", "Case Studies", "Process", "Pricing"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
}

export default function Footer() {
  return (
    <footer
      className="relative pt-16 pb-8 overflow-hidden"
      style={{
        background: "#020d06",
        borderTop: "1px solid rgba(0,255,136,0.08)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-14">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
            <a href="#" className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-md flex items-center justify-center text-sm font-black"
                style={{
                  background: "linear-gradient(135deg, #00ff88, #00cc6a)",
                  color: "#020d06",
                  boxShadow: "0 0 12px rgba(0,255,136,0.3)",
                }}
              >
                N
              </div>
              <span className="font-bold text-base" style={{ color: "#e8f5e9" }}>
                Nexus<span style={{ color: "#00ff88" }}>Studio</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed" style={{ color: "rgba(232,245,233,0.35)" }}>
              Premium web design & development for modern brands that demand the best.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {[
                {
                  label: "Twitter",
                  d: "M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z",
                },
                {
                  label: "LinkedIn",
                  d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
                },
                {
                  label: "Dribbble",
                  d: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32",
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="w-8 h-8 rounded-md flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    background: "rgba(0,255,136,0.06)",
                    border: "1px solid rgba(0,255,136,0.1)",
                    color: "rgba(232,245,233,0.4)",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement
                    el.style.color = "#00ff88"
                    el.style.borderColor = "rgba(0,255,136,0.3)"
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement
                    el.style.color = "rgba(232,245,233,0.4)"
                    el.style.borderColor = "rgba(0,255,136,0.1)"
                  }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d={s.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category} className="flex flex-col gap-3">
              <h4
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: "#00ff88" }}
              >
                {category}
              </h4>
              {items.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-sm transition-colors duration-200"
                  style={{ color: "rgba(232,245,233,0.35)" }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.color = "rgba(232,245,233,0.8)"
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.color = "rgba(232,245,233,0.35)"
                  }}
                >
                  {item}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6"
          style={{ borderTop: "1px solid rgba(0,255,136,0.06)" }}
        >
          <p className="text-xs" style={{ color: "rgba(232,245,233,0.25)" }}>
            © 2026 NexusStudio. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs" style={{ color: "rgba(232,245,233,0.25)" }}>
            <span
              className="inline-block w-1.5 h-1.5 rounded-full"
              style={{ background: "#00ff88", boxShadow: "0 0 6px #00ff88" }}
            />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  )
}
