"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval)
          setTimeout(() => setVisible(false), 400)
          return 100
        }
        return p + Math.random() * 18 + 4
      })
    }, 80)
    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: "#020d06" }}
        >
          {/* Grid bg */}
          <div className="absolute inset-0 grid-bg opacity-50" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(0,255,136,0.05) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center gap-8">
            {/* Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-black"
                style={{
                  background: "linear-gradient(135deg, #00ff88, #00cc6a)",
                  color: "#020d06",
                  boxShadow: "0 0 30px rgba(0,255,136,0.5)",
                }}
              >
                N
              </div>
              <span className="font-bold text-xl" style={{ color: "#e8f5e9" }}>
                Nexus<span style={{ color: "#00ff88" }}>Studio</span>
              </span>
            </motion.div>

            {/* Progress bar */}
            <div
              className="w-48 h-px rounded-full overflow-hidden"
              style={{ background: "rgba(0,255,136,0.1)" }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: "linear-gradient(90deg, #00ff88, #00cc6a)",
                  width: `${Math.min(progress, 100)}%`,
                  boxShadow: "0 0 8px rgba(0,255,136,0.6)",
                }}
                transition={{ duration: 0.1 }}
              />
            </div>

            <motion.p
              animate={{ opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-xs tracking-widest uppercase"
              style={{ color: "rgba(232,245,233,0.35)" }}
            >
              Loading experience
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
