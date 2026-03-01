'use client'
import { useEffect, useRef, useState } from 'react'

export default function Countdown() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  const [time, setTime] = useState({ d: '00', h: '00', m: '00', s: '00' })

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const tick = () => {
      const end = new Date('2026-03-31T23:59:59')
      let diff = Math.max(0, end - new Date())
      const d = Math.floor(diff / 86400000); diff %= 86400000
      const h = Math.floor(diff / 3600000); diff %= 3600000
      const m = Math.floor(diff / 60000); diff %= 60000
      const s = Math.floor(diff / 1000)
      const p = n => String(n).padStart(2, '0')
      setTime({ d: p(d), h: p(h), m: p(m), s: p(s) })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const blocks = [
    { val: time.d, label: 'Days' },
    { val: time.h, label: 'Hours' },
    { val: time.m, label: 'Minutes' },
    { val: time.s, label: 'Seconds' },
  ]

  return (
    <section id="challenge" ref={ref} className="py-20 md:py-28 bg-brand-deep relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-5 md:px-10 lg:px-16">
        <div className={`relative bg-brand-card border border-brand-border p-8 md:p-16 text-center clip-card-lg overflow-hidden reveal ${inView ? 'visible' : ''}`}>
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-brand-red to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-red/5 via-transparent to-transparent pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-7 h-px bg-brand-red" />
              <span className="font-condensed font-bold text-[11px] tracking-[4px] uppercase text-brand-red">Limited Offer</span>
              <div className="w-7 h-px bg-brand-red" />
            </div>

            <h2 className="font-bebas leading-none text-brand-cream mb-3" style={{ fontSize: 'clamp(32px,5vw,70px)' }}>
              MARCH TRANSFORMATION <span className="text-brand-red">CHALLENGE</span>
            </h2>
            <p className="text-brand-muted max-w-lg mx-auto text-[15px] leading-relaxed mb-8 md:mb-12">
              Join 200+ members competing for the <strong className="text-brand-cream">₹25,000 prize pool</strong>. Registration closes in:
            </p>

            <div className="flex justify-center gap-2 md:gap-6 mb-8 md:mb-12 flex-wrap">
              {blocks.map((b, i) => (
                <div key={b.label} className="flex items-center gap-2 md:gap-6">
                  {i > 0 && <span className="font-bebas text-brand-border text-3xl md:text-5xl pb-3">:</span>}
                  <div className="group bg-brand-black border border-brand-border px-4 md:px-8 py-3 md:py-5 min-w-[60px] md:min-w-[100px] hover:border-brand-red/40 transition-colors duration-300">
                    <div className="font-bebas text-brand-red leading-none group-hover:scale-110 transition-transform duration-300" style={{ fontSize: 'clamp(32px,5vw,60px)' }}>
                      {b.val}
                    </div>
                    <div className="font-condensed text-[9px] md:text-[11px] tracking-[3px] uppercase text-brand-muted mt-1">{b.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <a href="#contact"
              className="inline-block font-condensed font-bold text-[13px] tracking-[3px] uppercase bg-brand-red text-brand-black clip-btn px-10 py-4 hover:bg-brand-cream transition-colors duration-300 animate-pulse-glow">
              REGISTER FOR CHALLENGE
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
