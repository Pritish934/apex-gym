'use client'
import { useEffect, useRef, useState } from 'react'

const trainers = [
  { name:'RAJESH KUMAR', role:'Head Strength Coach', exp:'12 Years', cert:'IFBB Pro · NSCA-CSCS', initials:'RK' },
  { name:'PRIYA SHARMA', role:'Yoga & Mobility Expert', exp:'8 Years', cert:'RYT-500 · FRC', initials:'PS' },
  { name:'ARJUN MEHTA', role:'Combat & MMA Coach', exp:'10 Years', cert:'WBC · UFC Trained', initials:'AM' },
  { name:'SNEHA PATEL', role:'Nutrition & Wellness', exp:'6 Years', cert:'RD · Precision Nutrition', initials:'SP' },
]

export default function Trainers() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="trainers" ref={ref} className="py-20 md:py-32 bg-brand-black relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[500px] h-[400px] bg-brand-red/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">

        <div className={`mb-12 md:mb-20 reveal ${inView ? 'visible' : ''}`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-7 h-px bg-brand-red" />
            <span className="font-condensed font-bold text-[11px] tracking-[4px] uppercase text-brand-red">The Experts</span>
          </div>
          <h2 className="font-bebas leading-none text-brand-cream" style={{ fontSize: 'clamp(42px,6vw,84px)' }}>
            MEET YOUR <span className="text-brand-red">COACHES</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
          {trainers.map((t, i) => (
            <div key={t.name}
              className={`group bg-brand-card border border-brand-border overflow-hidden clip-card hover:border-brand-red/40 hover:-translate-y-1 transition-all duration-400 relative reveal ${inView ? 'visible' : ''}`}
              style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-red group-hover:w-full transition-all duration-500" />
              <div className="aspect-square bg-gradient-to-br from-[#1a1a1a] to-brand-black flex items-center justify-center relative overflow-hidden">
                <div className="absolute w-24 h-24 md:w-32 md:h-32 rounded-full border border-brand-red/10 group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute w-16 h-16 md:w-24 md:h-24 rounded-full border border-brand-red/20 group-hover:scale-125 transition-transform duration-700" />
                <span className="font-bebas text-brand-red/50 group-hover:text-brand-red relative z-10 transition-colors duration-300" style={{ fontSize: 'clamp(40px,6vw,64px)' }}>
                  {t.initials}
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-brand-card to-transparent opacity-80" />
              </div>
              <div className="p-3 md:p-5">
                <div className="font-bebas text-brand-cream group-hover:text-brand-red transition-colors duration-300 tracking-wide" style={{ fontSize: 'clamp(14px,1.6vw,20px)' }}>
                  {t.name}
                </div>
                <div className="font-condensed text-[10px] tracking-[2px] uppercase text-brand-muted mt-0.5 mb-2 md:mb-3">{t.role}</div>
                <div className="flex items-center justify-between gap-1 flex-wrap">
                  <span className="font-condensed text-[10px] tracking-[2px] uppercase text-brand-red">{t.exp}</span>
                  <span className="text-[10px] text-brand-muted hidden xs:block">{t.cert}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center mt-12 md:mt-16 reveal ${inView ? 'visible' : ''}`} style={{ transitionDelay: '400ms' }}>
          <p className="text-brand-muted mb-5 text-[15px]">All coaches are internationally certified and personally invested in your success.</p>
          <a href="#contact" className="inline-block font-condensed font-bold text-[13px] tracking-[3px] uppercase bg-brand-red text-brand-black clip-btn px-10 py-4 hover:bg-brand-cream transition-colors duration-300">
            TRAIN WITH THE BEST
          </a>
        </div>
      </div>
    </section>
  )
}
