'use client'
import { useEffect, useRef, useState } from 'react'

const plans = [
  {
    tag:'Perfect for beginners', name:'STARTER', monthPrice: 999, annualPrice: 799,
    features:['Full gym access (6AM–10PM)','Locker & shower access','2 group classes/week','Body assessment','Basic app access'],
    cta:'GET STARTED', featured: false,
  },
  {
    tag:'Best value for results', name:'ELITE', monthPrice: 1799, annualPrice: 1439,
    features:['Full gym access (24/7)','Unlimited group classes','4 PT sessions/month','Nutrition consultation','Premium app + tracking','Guest passes (2/month)'],
    cta:'JOIN ELITE', featured: true,
  },
  {
    tag:'For serious athletes', name:'LEGEND', monthPrice: 2999, annualPrice: 2399,
    features:['Full gym access (24/7)','Unlimited everything','8 PT sessions/month','Monthly meal plan','Body scan monthly','Spa & recovery suite','Exclusive events access'],
    cta:'GO LEGEND', featured: false,
  },
]

export default function Pricing() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  const [isAnnual, setIsAnnual] = useState(false)
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const toggle = () => {
    setAnimating(true)
    setTimeout(() => { setIsAnnual(v => !v); setAnimating(false) }, 180)
  }

  const fmt = n => n.toLocaleString('en-IN')

  return (
    <section id="pricing" ref={ref} className="py-20 md:py-32 bg-brand-deep relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-brand-red/[0.04] rounded-full blur-[150px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">

        <div className={`text-center mb-8 md:mb-14 reveal ${inView ? 'visible' : ''}`}>
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-7 h-px bg-brand-red" />
            <span className="font-condensed font-bold text-[11px] tracking-[4px] uppercase text-brand-red">Membership Plans</span>
            <div className="w-7 h-px bg-brand-red" />
          </div>
          <h2 className="font-bebas leading-none text-brand-cream" style={{ fontSize: 'clamp(42px,6vw,84px)' }}>
            CHOOSE YOUR <span className="text-brand-red">PATH</span>
          </h2>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-4 mt-5 flex-wrap">
            <span className={`font-condensed text-[13px] tracking-[2px] uppercase transition-colors duration-300 ${!isAnnual ? 'text-brand-cream' : 'text-brand-muted'}`}>Monthly</span>
            <button onClick={toggle}
              className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${isAnnual ? 'bg-brand-red' : 'bg-brand-border'}`}
              aria-label="Toggle annual pricing">
              <div className={`absolute top-1 w-4 h-4 bg-brand-cream rounded-full transition-all duration-300 ${isAnnual ? 'left-7' : 'left-1'}`} />
            </button>
            <span className={`font-condensed text-[13px] tracking-[2px] uppercase transition-colors duration-300 ${isAnnual ? 'text-brand-cream' : 'text-brand-muted'}`}>
              Annual{' '}
              <span className="text-brand-red text-[11px] border border-brand-red/30 px-2 py-0.5 ml-1">SAVE 20%</span>
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-6 items-start">
          {plans.map((plan, i) => (
            <div key={plan.name}
              className={`relative flex flex-col p-7 md:p-10 border transition-all duration-500 clip-card hover:-translate-y-1
                reveal ${inView ? 'visible' : ''}
                ${plan.featured
                  ? 'bg-brand-card border-brand-red/50 glow-red md:-translate-y-4 hover:md:-translate-y-5'
                  : 'bg-brand-card border-brand-border hover:border-brand-red/30'}`}
              style={{ transitionDelay: `${i * 100}ms` }}>

              {plan.featured && (
                <>
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-brand-red" />
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-red text-brand-black font-condensed font-bold text-[10px] tracking-[3px] uppercase px-5 py-2 clip-btn-sm whitespace-nowrap">
                    MOST POPULAR
                  </div>
                </>
              )}

              <div className="font-condensed text-[10px] tracking-[3px] uppercase text-brand-muted mb-1">{plan.tag}</div>
              <div className="font-bebas text-3xl text-brand-cream tracking-[3px] mb-6">{plan.name}</div>

              <div className={`flex items-end gap-1 mb-6 transition-opacity duration-150 ${animating ? 'opacity-0' : 'opacity-100'}`}>
                <span className="font-condensed text-base text-brand-muted pb-2">₹</span>
                <span className="font-bebas text-brand-red leading-none" style={{ fontSize: 'clamp(52px,6vw,68px)' }}>
                  {fmt(isAnnual ? plan.annualPrice : plan.monthPrice)}
                </span>
                <span className="font-condensed text-[13px] text-brand-muted pb-2">/mo</span>
              </div>

              <ul className="flex flex-col gap-3 flex-1 mb-8">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-3 text-sm text-brand-muted">
                    <span className="w-4 h-4 mt-0.5 flex-shrink-0 bg-brand-red/10 border border-brand-red/30 flex items-center justify-center text-brand-red text-[10px]">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <a href="#contact"
                className={`block text-center font-condensed font-bold text-[13px] tracking-[3px] uppercase py-4 clip-btn transition-all duration-300
                  ${plan.featured ? 'bg-brand-red text-brand-black hover:bg-brand-cream' : 'border border-brand-red/30 text-brand-cream hover:bg-brand-red hover:text-brand-black hover:border-brand-red'}`}>
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className={`text-center text-brand-muted text-[13px] mt-8 reveal ${inView ? 'visible' : ''}`} style={{ transitionDelay: '400ms' }}>
          7-day free trial included. No credit card needed. Cancel anytime.
        </p>
      </div>
    </section>
  )
}
