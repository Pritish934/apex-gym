'use client'
import { useEffect, useRef, useState } from 'react'

export default function BmiCalculator() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  const [form, setForm] = useState({ height: '', weight: '', age: '', gender: 'male' })
  const [result, setResult] = useState(null)
  const [toast, setToast] = useState('')

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const showToast = msg => {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }

  const calcBMI = () => {
    const h = parseFloat(form.height), w = parseFloat(form.weight)
    if (!h || !w || h < 50 || h > 250 || w < 10 || w > 300) {
      showToast('Please enter valid height and weight')
      return
    }
    const bmi = +(w / ((h / 100) ** 2)).toFixed(1)
    let cat, color, range, barW, advice
    if (bmi < 18.5) {
      cat = 'UNDERWEIGHT'; color = '#3b82f6'; range = 'underweight'; barW = 15
      advice = `At ${bmi} BMI, you're below the healthy range. Our nutrition coaches will build a calorie-surplus meal plan and muscle-gaining program tailored just for you.`
    } else if (bmi < 25) {
      cat = 'HEALTHY WEIGHT'; color = '#22c55e'; range = 'normal'; barW = 38
      advice = `Great news! At ${bmi} BMI you're in the ideal range. Our coaches can help you build lean muscle, improve performance and take your fitness to elite level.`
    } else if (bmi < 30) {
      cat = 'OVERWEIGHT'; color = '#f59e0b'; range = 'overweight'; barW = 62
      advice = `At ${bmi} BMI, you're slightly above the healthy range. A combination of HIIT, strength training and our nutrition plan can get you to your goal in 3–4 months.`
    } else {
      cat = 'OBESE'; color = '#e8001d'; range = 'obese'; barW = 88
      advice = `At ${bmi} BMI, it's time to take action. Our coaches have helped hundreds in your position lose 15–30kg safely. Start with a free session today — no judgment, just results.`
    }
    setResult({ bmi, cat, color, range, barW, advice })
    showToast(`BMI: ${bmi} — ${cat}`)
  }

  const ranges = [
    { key: 'underweight', label: 'Underweight', sub: '< 18.5' },
    { key: 'normal', label: 'Normal', sub: '18.5–24.9' },
    { key: 'overweight', label: 'Overweight', sub: '25–29.9' },
    { key: 'obese', label: 'Obese', sub: '30+' },
  ]

  const inputCls = "w-full bg-brand-black border border-brand-border text-brand-cream font-barlow text-[15px] px-4 py-3.5 outline-none focus:border-brand-red/50 transition-colors placeholder:text-brand-border"

  return (
    <section id="bmi" ref={ref} className="py-20 md:py-32 bg-brand-black relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-red/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-brand-card border border-brand-red/40 text-brand-cream font-condensed text-[12px] tracking-[2px] uppercase px-6 py-3 z-[9000] clip-btn transition-all duration-300 whitespace-nowrap">
          {toast}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">
        <div className={`text-center mb-12 reveal ${inView ? 'visible' : ''}`}>
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-7 h-px bg-brand-red" />
            <span className="font-condensed font-bold text-[11px] tracking-[4px] uppercase text-brand-red">Free Tool</span>
            <div className="w-7 h-px bg-brand-red" />
          </div>
          <h2 className="font-bebas leading-none text-brand-cream" style={{ fontSize: 'clamp(42px,6vw,84px)' }}>
            CHECK YOUR <span className="text-brand-red">BMI</span>
          </h2>
          <p className="text-brand-muted text-[15px] max-w-md mx-auto mt-3 leading-relaxed">Know where you stand today. Our coaches will take you where you want to be.</p>
        </div>

        <div className={`bg-brand-card border border-brand-border clip-card-lg p-7 md:p-14 relative reveal ${inView ? 'visible' : ''}`}
          style={{ ['--tw-border-opacity']: 1 }}>
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-red via-brand-red/40 to-transparent" />

          <div className="grid md:grid-cols-2 gap-10 md:gap-16">
            {/* Form */}
            <div>
              <div className="font-bebas text-xl md:text-2xl text-brand-cream tracking-[2px] mb-5">Enter Your Details</div>
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-condensed text-[10px] tracking-[3px] uppercase text-brand-muted block mb-1.5">Age</label>
                    <input type="number" className={inputCls} placeholder="25" min="10" max="100"
                      value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} />
                  </div>
                  <div>
                    <label className="font-condensed text-[10px] tracking-[3px] uppercase text-brand-muted block mb-1.5">Gender</label>
                    <select className={`${inputCls} cursor-pointer appearance-none`}
                      value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })}
                      style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%238a8a8a'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center' }}>
                      <option value="male" className="bg-brand-black">Male</option>
                      <option value="female" className="bg-brand-black">Female</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-condensed text-[10px] tracking-[3px] uppercase text-brand-muted block mb-1.5">Height (cm)</label>
                    <input type="number" className={inputCls} placeholder="175" min="100" max="250"
                      value={form.height} onChange={e => setForm({ ...form, height: e.target.value })}
                      onKeyDown={e => e.key === 'Enter' && calcBMI()} />
                  </div>
                  <div>
                    <label className="font-condensed text-[10px] tracking-[3px] uppercase text-brand-muted block mb-1.5">Weight (kg)</label>
                    <input type="number" className={inputCls} placeholder="70" min="10" max="300"
                      value={form.weight} onChange={e => setForm({ ...form, weight: e.target.value })}
                      onKeyDown={e => e.key === 'Enter' && calcBMI()} />
                  </div>
                </div>
                <button onClick={calcBMI}
                  className="w-full font-condensed font-bold text-[13px] tracking-[3px] uppercase bg-brand-red text-brand-black clip-btn py-4 hover:bg-brand-cream transition-colors duration-300 mt-1">
                  CALCULATE MY BMI →
                </button>
              </div>
            </div>

            {/* Result */}
            <div className="flex items-center justify-center">
              {!result ? (
                <div className="text-center border border-dashed border-brand-border p-10 w-full">
                  <div className="text-5xl mb-4">📊</div>
                  <div className="font-bebas text-xl text-brand-border tracking-[2px]">YOUR RESULT WILL APPEAR HERE</div>
                  <div className="text-brand-muted text-sm mt-2">Fill in your details and hit Calculate</div>
                </div>
              ) : (
                <div className="w-full flex flex-col gap-5">
                  <div>
                    <div className="font-condensed text-[10px] tracking-[3px] uppercase text-brand-muted mb-1">Your BMI Score</div>
                    <div className="flex items-end gap-2">
                      <span className="font-bebas leading-none" style={{ fontSize: 'clamp(56px,8vw,80px)', color: result.color }}>{result.bmi}</span>
                      <span className="font-condensed text-lg text-brand-muted pb-2">BMI</span>
                    </div>
                    <div className="font-bebas text-2xl tracking-[2px]" style={{ color: result.color }}>{result.cat}</div>
                  </div>

                  {/* Bar */}
                  <div>
                    <div className="bg-brand-border h-1.5 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-700" style={{ width: result.barW + '%', background: result.color }} />
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {ranges.map(r => (
                        <span key={r.key}
                          className={`font-condensed text-[10px] tracking-[1px] uppercase px-2 py-1 border transition-colors duration-300 ${result.range === r.key ? 'border-current' : 'border-brand-border text-brand-border'}`}
                          style={result.range === r.key ? { color: result.color, borderColor: result.color } : {}}>
                          {r.label} {r.sub}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="text-sm text-brand-muted leading-relaxed p-4 border border-brand-border border-l-2" style={{ borderLeftColor: result.color }}>
                    {result.advice}
                  </div>

                  <a href="#contact" className="block text-center font-condensed font-bold text-[13px] tracking-[3px] uppercase bg-brand-red text-brand-black clip-btn py-4 hover:bg-brand-cream transition-colors duration-300">
                    GET FREE CONSULTATION →
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
