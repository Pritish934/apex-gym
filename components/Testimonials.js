'use client'
import { useEffect, useRef, useState } from 'react'

const testis = [
  { quote: '"APEX completely transformed my life. The trainers push you to your absolute limit and the community keeps you coming back. Best decision I ever made."', name: 'VIKRAM SINGH', role: 'Lost 22kg in 6 months', initials: 'VS' },
  { quote: '"I\'ve been to gyms all over India. APEX is in a different league. Coach Rajesh took my deadlift from 80kg to 140kg in under a year."', name: 'ANANYA ROY', role: 'Competing Powerlifter', initials: 'AR' },
  { quote: '"The 24/7 access is a game changer. I work late but never miss a workout. The 6AM HIIT classes are brutal but worth every drop of sweat."', name: 'ROHAN DAS', role: 'Corporate Professional', initials: 'RD' },
  { quote: '"Priya\'s yoga classes changed how I move. My back pain is gone, posture improved, and I feel stronger than I did at 25. Pure magic."', name: 'PRIYANKA GUPTA', role: 'Lost 15kg, gained confidence', initials: 'PG' },
]

export default function Testimonials() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  const [cur, setCur] = useState(0)
  const [fading, setFading] = useState(false)
  const autoRef = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const go = i => {
    setFading(true)
    clearInterval(autoRef.current)
    setTimeout(() => { setCur(i); setFading(false) }, 220)
    autoRef.current = setInterval(() => go((i + 1) % testis.length), 5500)
  }

  useEffect(() => {
    autoRef.current = setInterval(() => setCur(c => (c + 1) % testis.length), 5500)
    return () => clearInterval(autoRef.current)
  }, [])

  const stats = [
    { num: '4.9', label: 'Google Rating', sub: '800+ reviews' },
    { num: '92%', label: 'Renew Rate', sub: 'Members stay' },
    { num: '3X', label: 'Faster Results', sub: 'vs home workout' },
    { num: '500+', label: 'Transformations', sub: 'This year alone' },
  ]

  return (
    <section id="testimonials" ref={ref} className="py-20 md:py-32 bg-brand-black relative overflow-hidden">
      <div className="absolute top-8 right-8 font-bebas text-white/[0.014] pointer-events-none select-none" style={{ fontSize: 'clamp(80px,14vw,200px)' }}>"</div>
      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">

        <div className={`mb-12 md:mb-16 reveal ${inView ? 'visible' : ''}`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-7 h-px bg-brand-red" />
            <span className="font-condensed font-bold text-[11px] tracking-[4px] uppercase text-brand-red">Real Results</span>
          </div>
          <h2 className="font-bebas leading-none text-brand-cream" style={{ fontSize: 'clamp(42px,6vw,84px)' }}>
            MEMBER <span className="text-brand-red">STORIES</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Testimonial card */}
          <div className={`reveal-left ${inView ? 'visible' : ''}`}>
            <div className="bg-brand-card border border-brand-border p-7 md:p-12 clip-card-lg relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-red via-brand-red/40 to-transparent" />
              <div className="flex gap-1 mb-5">
                {Array(5).fill(0).map((_, i) => <span key={i} className="text-brand-red text-base">★</span>)}
              </div>
              <p className={`font-barlow italic leading-relaxed mb-7 transition-opacity duration-200 ${fading ? 'opacity-0' : 'opacity-100'}`}
                style={{ fontSize: 'clamp(15px,1.5vw,18px)', color: 'rgba(240,236,228,0.85)' }}>
                {testis[cur].quote}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 flex-shrink-0 bg-brand-red/10 border border-brand-red/30 flex items-center justify-center font-bebas text-brand-red text-sm">
                  {testis[cur].initials}
                </div>
                <div>
                  <div className="font-bebas text-xl text-brand-cream tracking-[2px]">{testis[cur].name}</div>
                  <div className="font-condensed text-[10px] tracking-[2px] uppercase text-brand-red mt-0.5">{testis[cur].role}</div>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3 mt-4">
              {testis.map((_, i) => (
                <button key={i} onClick={() => go(i)} aria-label={`Testimonial ${i + 1}`}
                  className={`h-0.5 transition-all duration-300 bg-brand-border ${cur === i ? 'w-8 bg-brand-red' : 'w-4 hover:bg-brand-muted'}`} />
              ))}
              <div className="flex gap-2 ml-auto">
                {[['←', -1], ['→', 1]].map(([arrow, dir]) => (
                  <button key={arrow} onClick={() => go((cur + dir + testis.length) % testis.length)}
                    className="w-9 h-9 border border-brand-border text-brand-muted hover:border-brand-red hover:text-brand-red transition-all duration-300 flex items-center justify-center text-sm">
                    {arrow}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Stats grid */}
          <div className={`grid grid-cols-2 gap-3 md:gap-4 reveal-right ${inView ? 'visible' : ''}`}>
            {stats.map(s => (
              <div key={s.label} className="bg-brand-card border border-brand-border p-5 md:p-7 hover:border-brand-red/30 hover:-translate-y-0.5 transition-all duration-300">
                <div className="font-bebas text-brand-red leading-none" style={{ fontSize: 'clamp(36px,4vw,52px)' }}>{s.num}</div>
                <div className="font-condensed font-bold text-[11px] tracking-[2px] uppercase text-brand-cream mt-1">{s.label}</div>
                <div className="text-[12px] text-brand-muted mt-0.5">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
