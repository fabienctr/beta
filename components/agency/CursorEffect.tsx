"use client"

import { useEffect, useRef } from "react"

export default function CursorEffect() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const followerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const follower = followerRef.current
    if (!cursor || !follower) return

    let mouseX = 0
    let mouseY = 0
    let followerX = 0
    let followerY = 0

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      cursor.style.left = mouseX + "px"
      cursor.style.top = mouseY + "px"
    }

    const animate = () => {
      followerX += (mouseX - followerX) * 0.12
      followerY += (mouseY - followerY) * 0.12
      follower.style.left = followerX + "px"
      follower.style.top = followerY + "px"
      requestAnimationFrame(animate)
    }

    const onEnterLink = () => follower.classList.add("hovering")
    const onLeaveLink = () => follower.classList.remove("hovering")

    document.addEventListener("mousemove", onMove)
    const raf = requestAnimationFrame(animate)

    const addListeners = () => {
      document
        .querySelectorAll("a, button, [role='button'], .cursor-hover")
        .forEach((el) => {
          el.addEventListener("mouseenter", onEnterLink)
          el.addEventListener("mouseleave", onLeaveLink)
        })
    }

    addListeners()
    const observer = new MutationObserver(addListeners)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener("mousemove", onMove)
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} className="cursor" aria-hidden="true" />
      <div ref={followerRef} className="cursor-follower" aria-hidden="true" />
    </>
  )
}
