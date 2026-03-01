'use client'
import { useEffect, useRef, useState } from 'react'

function useCountUp(target, duration, start) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!start) return
    let s = null
    const step = ts => {
      if (!s) s = ts
      const p = Math.min((ts - s) / duration, 1)
      setVal(Math.floor(p * target))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [start])
  return val
}

export default function Hero() {
  const [started, setStarted] = useState(false)
  const [visible, setVisible] = useState(false)
  const statsRef = useRef(null)

  useEffect(() => {
    setVisible(true)
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); obs.disconnect() } }, { threshold: 0.5 })
    if (statsRef.current) obs.observe(statsRef.current)
    return () => obs.disconnect()
  }, [])

  const cnt1 = useCountUp(2500, 2200, started)
  const cnt2 = useCountUp(98, 1800, started)
  const cnt3 = useCountUp(15, 1400, started)

  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-brand-black overflow-hidden">
      {/* Grid bg */}
      <div className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(#f0ece4 1px,transparent 1px),linear-gradient(90deg,#f0ece4 1px,transparent 1px)', backgroundSize: '60px 60px' }} />

      {/* Glows */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-brand-red/[0.07] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-[380px] h-[380px] bg-brand-red/[0.04] rounded-full blur-[100px] pointer-events-none" />

      {/* Big bg letter */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
        <span className="font-bebas text-[20vw] text-white/[0.014] tracking-widest select-none">APEX</span>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-16 pt-28 md:pt-36 pb-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left */}
          <div>
            <div className={`inline-flex items-center gap-3 mb-6 md:mb-8 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="w-7 h-px bg-brand-red" />
              <span className="font-condensed font-bold text-[11px] tracking-[4px] uppercase text-brand-red">Est. 2010 · Kolkata's #1 Gym</span>
            </div>

            <h1 className={`font-bebas leading-[0.93] mb-5 md:mb-6 transition-all duration-700 delay-100 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ fontSize: 'clamp(64px, 10vw, 130px)' }}>
              FORGE YOUR
              <span className="text-brand-red block relative">
                LEGEND
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-brand-red via-brand-red/50 to-transparent" />
              </span>
            </h1>

            <p className={`text-brand-muted leading-relaxed max-w-lg mb-8 md:mb-10 transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ fontSize: 'clamp(15px, 1.5vw, 18px)' }}>
              No shortcuts. No excuses. Raw dedication, world-class equipment, and coaches who push you past every limit you thought you had.
            </p>

            <div className={`flex flex-wrap gap-3 mb-10 md:mb-14 transition-all duration-700 delay-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <a href="#contact" className="font-condensed font-bold text-[13px] tracking-[3px] uppercase bg-brand-red text-brand-black clip-btn px-8 py-4 hover:bg-brand-cream transition-colors duration-300 animate-pulse-glow">
                FREE TRIAL
              </a>
              <a href="#programs" className="font-condensed font-bold text-[13px] tracking-[3px] uppercase text-brand-cream border border-brand-cream/20 clip-btn px-8 py-4 hover:border-brand-red/50 hover:text-brand-red transition-colors duration-300">
                OUR PROGRAMS
              </a>
            </div>

            {/* Stats */}
            <div ref={statsRef}
              className={`flex gap-6 md:gap-10 transition-all duration-700 delay-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              {[
                { val: cnt1.toLocaleString('en-IN') + '+', label: 'Members' },
                { val: cnt2 + '%', label: 'Success Rate' },
                { val: cnt3 + '+', label: 'Expert Trainers' },
              ].map((s, i) => (
                <div key={i} className="flex items-center gap-6 md:gap-10">
                  {i > 0 && <div className="w-px h-10 bg-brand-border" />}
                  <div>
                    <div className="font-bebas text-brand-red" style={{ fontSize: 'clamp(36px, 4vw, 52px)', lineHeight: 1 }}>{s.val}</div>
                    <div className="font-condensed text-[11px] tracking-[3px] uppercase text-brand-muted">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right card — hidden on mobile */}
          <div className={`relative hidden lg:block transition-all duration-1000 delay-400 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <div className="relative bg-brand-card border border-brand-border overflow-hidden clip-card-lg">
              <div className="aspect-[4/5] bg-gradient-to-br from-[#1a1a1a] via-brand-card to-brand-black flex items-center justify-center relative overflow-hidden">
                <span className="font-bebas text-[200px] text-brand-red/[0.06] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none">A</span>
                <svg viewBox="0 0 300 400" className="w-48 opacity-[0.14] relative z-10" fill="#e8001d">
                  <rect x="20" y="175" width="260" height="14" rx="7"/>
                  <rect x="18" y="175" width="52" height="84" rx="9"/>
                  <rect x="230" y="175" width="52" height="84" rx="9"/>
                  <rect x="122" y="115" width="56" height="72" rx="7"/>
                  <circle cx="150" cy="86" r="36"/>
                  <rect x="133" y="189" width="34" height="164" rx="7"/>
                  <rect x="118" y="308" width="28" height="80" rx="5"/>
                  <rect x="154" y="308" width="28" height="80" rx="5"/>
                </svg>
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/95 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="font-condensed text-[10px] tracking-[3px] uppercase text-brand-red mb-1">FEATURED TRAINER</div>
                  <div className="font-bebas text-2xl text-brand-cream">COACH RAJESH</div>
                  <div className="text-sm text-brand-muted">IFBB Pro · 12 Years Experience</div>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-3 -right-3 bg-brand-red text-brand-black font-condensed font-bold text-[11px] tracking-[2px] uppercase px-4 py-2 clip-btn-sm">
              OPEN 24/7
            </div>
            <div className="absolute -bottom-5 -left-5 bg-brand-card border border-brand-border p-4 min-w-[180px]"
              style={{ boxShadow: '0 0 30px rgba(232,0,29,0.1)' }}>
              <div className="font-condensed text-[10px] tracking-[3px] uppercase text-brand-muted mb-1">This Month</div>
              <div className="font-bebas text-3xl text-brand-red leading-none">142 NEW</div>
              <div className="font-condensed text-[11px] text-brand-cream uppercase tracking-[2px]">Members Joined</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-up" style={{ animationDelay: '1.2s' }}>
        <span className="font-condensed text-[9px] tracking-[4px] uppercase text-brand-muted">SCROLL</span>
        <div className="w-px h-10 bg-gradient-to-b from-brand-muted to-transparent" />
      </div>
    </section>
  )
}
