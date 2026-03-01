'use client'
import { useEffect, useRef, useState } from 'react'

const programs = [
  { icon:'🏋️', num:'01', name:'STRENGTH & POWER', desc:'Build raw, functional strength with progressive overload programs designed by elite powerlifting coaches.', tags:['Olympic Lifting','Deadlift','Squat Mastery'] },
  { icon:'🥊', num:'02', name:'COMBAT TRAINING', desc:'MMA, Boxing and Muay Thai sessions for all levels. Sharpen your reflexes and conditioning.', tags:['Boxing','Muay Thai','MMA'] },
  { icon:'🔥', num:'03', name:'HIIT & CARDIO', desc:'High-intensity interval training that torches fat and skyrockets your cardiovascular endurance.', tags:['Fat Burn','Metabolic Boost','Endurance'] },
  { icon:'🧘', num:'04', name:'YOGA & MOBILITY', desc:'Unlock flexibility, reduce injury risk, and build mind-muscle connection with expert instructors.', tags:['Power Yoga','Mobility Flow','Meditation'] },
  { icon:'🏃', num:'05', name:'CROSSFIT', desc:'Community-driven WODs combining strength, endurance and agility for total body transformation.', tags:['Daily WODs','Team Challenges','Tracking'] },
  { icon:'🥗', num:'06', name:'NUTRITION COACHING', desc:'Personalized meal plans and supplement guidance from certified dietitians to maximize gains.', tags:['Meal Planning','Supplements','Body Comp'] },
]

export default function Programs() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold: 0.08 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="programs" ref={ref} className="py-20 md:py-32 bg-brand-deep relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">

        <div className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-20 reveal ${inView ? 'visible' : ''}`}>
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-7 h-px bg-brand-red" />
              <span className="font-condensed font-bold text-[11px] tracking-[4px] uppercase text-brand-red">What We Offer</span>
            </div>
            <h2 className="font-bebas leading-none text-brand-cream" style={{ fontSize: 'clamp(42px,6vw,84px)' }}>
              ELITE <span className="text-brand-red">PROGRAMS</span>
            </h2>
          </div>
          <p className="text-brand-muted text-[15px] leading-relaxed max-w-xs">Every program engineered for maximum results. From beginner to beast mode.</p>
        </div>

        <div className="grid xs:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-border">
          {programs.map((p, i) => (
            <div key={p.num}
              className={`group bg-brand-deep p-6 md:p-10 relative overflow-hidden hover:bg-brand-card transition-all duration-300 cursor-pointer reveal ${inView ? 'visible' : ''}`}
              style={{ transitionDelay: `${i * 70}ms` }}>
              <div className="absolute top-0 left-0 w-0 h-0.5 bg-brand-red group-hover:w-full transition-all duration-500" />
              <div className="flex items-start justify-between mb-5 md:mb-6">
                <span style={{ fontSize: 'clamp(28px,3vw,36px)' }}>{p.icon}</span>
                <span className="font-bebas text-brand-border group-hover:text-brand-red/20 transition-colors duration-500" style={{ fontSize: 'clamp(36px,4vw,52px)', lineHeight: 1 }}>{p.num}</span>
              </div>
              <h3 className="font-bebas text-brand-cream group-hover:text-brand-red transition-colors duration-300 mb-2 tracking-wide" style={{ fontSize: 'clamp(18px,2vw,22px)' }}>{p.name}</h3>
              <p className="text-brand-muted text-[13px] md:text-[14px] leading-relaxed mb-5 md:mb-6">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map(t => (
                  <span key={t} className="font-condensed text-[10px] tracking-[2px] uppercase text-brand-muted border border-brand-border group-hover:border-brand-red/30 group-hover:text-brand-cream px-2 py-1 transition-all duration-300">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
