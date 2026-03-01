'use client'
import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    // Only on pointer:fine devices
    if (!window.matchMedia('(pointer: fine)').matches) return
    let mx = 0, my = 0, rx = 0, ry = 0
    const onMove = e => {
      mx = e.clientX; my = e.clientY
      if (dot.current) dot.current.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`
    }
    const animate = () => {
      rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`
      requestAnimationFrame(animate)
    }
    window.addEventListener('mousemove', onMove)
    animate()
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <>
      <div ref={dot} className="fixed top-0 left-0 w-2.5 h-2.5 bg-brand-red rounded-full pointer-events-none z-[99999] will-change-transform hidden md:block" />
      <div ref={ring} className="fixed top-0 left-0 w-9 h-9 border border-brand-red/50 rounded-full pointer-events-none z-[99998] will-change-transform hidden md:block" />
    </>
  )
}
