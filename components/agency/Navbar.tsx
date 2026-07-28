"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "Company", href: "#company" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        <div
          style={{
            background: scrolled ? "rgba(2, 13, 6, 0.95)" : "transparent",
            backdropFilter: scrolled ? "blur(24px)" : "none",
            WebkitBackdropFilter: scrolled ? "blur(24px)" : "none",
            borderBottom: scrolled ? "1px solid rgba(0, 255, 136, 0.08)" : "1px solid transparent",
            transition: "all 0.4s ease",
          }}
        >
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 group">
              <div
                className="w-7 h-7 rounded-md flex items-center justify-center text-sm font-black"
                style={{
                  background: "linear-gradient(135deg, #00ff88, #00cc6a)",
                  color: "#020d06",
                  boxShadow: "0 0 16px rgba(0,255,136,0.4)",
                  transition: "transform 0.3s ease",
                }}
              >
                N
              </div>
              <span className="font-bold text-base" style={{ color: "#e8f5e9" }}>
                Nexus<span style={{ color: "#00ff88" }}>Studio</span>
              </span>
            </a>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-4 py-2 rounded-md text-sm font-medium transition-all duration-200"
                  style={{ color: "rgba(232,245,233,0.5)" }}
                  onMouseEnter={(e) => { (e.target as HTMLElement).style.color = "#e8f5e9"; (e.target as HTMLElement).style.background = "rgba(255,255,255,0.04)" }}
                  onMouseLeave={(e) => { (e.target as HTMLElement).style.color = "rgba(232,245,233,0.5)"; (e.target as HTMLElement).style.background = "transparent" }}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right side */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="#"
                className="text-sm font-medium px-4 py-2 rounded-md transition-all duration-200"
                style={{ color: "rgba(232,245,233,0.4)" }}
                onMouseEnter={(e) => { (e.target as HTMLElement).style.color = "rgba(232,245,233,0.8)" }}
                onMouseLeave={(e) => { (e.target as HTMLElement).style.color = "rgba(232,245,233,0.4)" }}
              >
                Login
              </a>
              <a href="#contact" className="btn-primary" style={{ padding: "10px 20px", fontSize: "0.85rem" }}>
                Start a Project
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            {/* Mobile toggle */}
            <button
              className="md:hidden p-2 rounded-md"
              style={{ color: "#e8f5e9" }}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <div style={{ width: "20px", display: "flex", flexDirection: "column", gap: "5px" }}>
                <span style={{ display: "block", height: "1px", background: "#00ff88", transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(4px, 4px)" : "none" }} />
                <span style={{ display: "block", height: "1px", background: "#00ff88", transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
                <span style={{ display: "block", height: "1px", background: "#00ff88", transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(4px, -4px)" : "none" }} />
              </div>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 md:hidden"
            style={{ background: "rgba(2, 13, 6, 0.98)", borderBottom: "1px solid rgba(0,255,136,0.1)", backdropFilter: "blur(24px)" }}
          >
            <div className="flex flex-col px-6 py-4 gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="px-3 py-3 rounded-lg text-sm font-medium"
                  style={{ color: "rgba(232,245,233,0.7)" }}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="mt-3 pt-3" style={{ borderTop: "1px solid rgba(0,255,136,0.08)" }}>
                <a href="#contact" className="btn-primary w-full justify-center" onClick={() => setMenuOpen(false)}>
                  Start a Project
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
