"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"

const testimonials = [
  {
    quote:
      "Nexus Studio completely transformed our online presence. We went from a forgettable site to a conversion machine. Leads tripled in the first month.",
    name: "Sarah Chen",
    role: "CEO, Helix Finance",
    avatar: "SC",
    rating: 5,
  },
  {
    quote:
      "The attention to detail and animation quality was unlike anything I've seen from an agency. They delivered ahead of schedule and over expectation.",
    name: "Marcus Reid",
    role: "Head of Product, Orion SaaS",
    avatar: "MR",
    rating: 5,
  },
  {
    quote:
      "We saw a 4× lift in trial signups within 6 weeks of launching the new site. The ROI from this project is absolutely insane.",
    name: "Lena Hoffmann",
    role: "CMO, Zenith AI",
    avatar: "LH",
    rating: 5,
  },
  {
    quote:
      "They understood our brand better than we did. The final product is visually stunning and performs flawlessly across every device.",
    name: "David Park",
    role: "Founder, Aether Studio",
    avatar: "DP",
    rating: 5,
  },
  {
    quote:
      "Working with Nexus was a game-changer. Our e-commerce AOV went up 89% and page speed went from 54 to 98. Phenomenal team.",
    name: "Amara Diallo",
    role: "Director of Growth, Nova Commerce",
    avatar: "AD",
    rating: 5,
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill={i < rating ? "#00ff88" : "none"}
          stroke="#00ff88"
          strokeWidth="2"
          style={{ opacity: i < rating ? 1 : 0.2 }}
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setActive((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const go = (index: number) => {
    setDirection(index > active ? 1 : -1)
    setActive(index)
  }

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
      filter: "blur(8px)",
    }),
    center: {
      x: 0,
      opacity: 1,
      filter: "blur(0px)",
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
      filter: "blur(8px)",
    }),
  }

  const t = testimonials[active]

  return (
    <section ref={ref} className="relative py-24 overflow-hidden" style={{ background: "#020d06" }}>
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(0,255,136,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="tag-badge">Client love</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-black tracking-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#e8f5e9" }}
          >
            Don't take our word for it
          </motion.h2>
        </div>

        {/* Testimonial card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative overflow-hidden"
        >
          <div
            className="rounded-2xl p-8 md:p-12 relative overflow-hidden"
            style={{
              background: "rgba(6,18,9,0.7)",
              border: "1px solid rgba(0,255,136,0.12)",
              backdropFilter: "blur(20px)",
            }}
          >
            {/* Big quote mark */}
            <div
              className="absolute top-4 right-6 text-8xl font-black leading-none select-none"
              style={{ color: "rgba(0,255,136,0.06)", fontFamily: "Georgia, serif" }}
            >
              "
            </div>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10"
              >
                <StarRating rating={t.rating} />

                <blockquote
                  className="text-lg md:text-xl font-medium leading-relaxed mt-5 mb-8"
                  style={{ color: "rgba(232,245,233,0.85)" }}
                >
                  "{t.quote}"
                </blockquote>

                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                    style={{
                      background: "linear-gradient(135deg, rgba(0,255,136,0.2), rgba(0,204,106,0.1))",
                      border: "1px solid rgba(0,255,136,0.3)",
                      color: "#00ff88",
                    }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold" style={{ color: "#e8f5e9" }}>
                      {t.name}
                    </div>
                    <div className="text-xs" style={{ color: "rgba(232,245,233,0.4)" }}>
                      {t.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === active ? "24px" : "6px",
                height: "6px",
                background: i === active ? "#00ff88" : "rgba(0,255,136,0.2)",
                boxShadow: i === active ? "0 0 8px rgba(0,255,136,0.5)" : "none",
              }}
            />
          ))}
        </div>

        {/* Navigation */}
        <div className="flex justify-center gap-3 mt-6">
          <button
            onClick={() => go((active - 1 + testimonials.length) % testimonials.length)}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
            style={{
              background: "rgba(0,255,136,0.06)",
              border: "1px solid rgba(0,255,136,0.15)",
              color: "rgba(232,245,233,0.5)",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => go((active + 1) % testimonials.length)}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
            style={{
              background: "rgba(0,255,136,0.06)",
              border: "1px solid rgba(0,255,136,0.15)",
              color: "rgba(232,245,233,0.5)",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
