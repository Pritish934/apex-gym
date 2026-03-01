'use client'
import { useEffect, useRef, useState } from 'react'

export default function Contact() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', goal: '', plan: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const showToast = msg => { setToast(msg); setTimeout(() => setToast(''), 3200) }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.phone.trim() || form.phone.length < 10) e.phone = 'Enter a valid phone'
    if (!form.email.trim() || !form.email.includes('@')) e.email = 'Enter a valid email'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = () => {
    if (!validate()) { showToast('Please fill in all required fields'); return }
    setSubmitted(true)
    showToast('Message sent! We\'ll call you soon 🔥')
  }

  const inputCls = (field) => `w-full bg-brand-card border font-barlow text-[14px] text-brand-cream px-4 py-4 outline-none transition-colors duration-300 placeholder:text-brand-muted/40
    ${errors[field] ? 'border-brand-red/60' : 'border-brand-border focus:border-brand-red/50'}`

  const info = [
    { icon: '📍', label: 'Location', val: '42, Park Street, Kolkata — 700016' },
    { icon: '📞', label: 'Phone', val: '+91 98300 12345' },
    { icon: '✉️', label: 'Email', val: 'hello@apexgym.in' },
    { icon: '🕐', label: 'Hours', val: '24/7 Elite & Legend · Starter 6AM–10PM' },
  ]

  return (
    <section id="contact" ref={ref} className="py-20 md:py-32 bg-brand-black relative overflow-hidden">
      <div className="absolute top-0 left-0 w-80 h-80 bg-brand-red/5 rounded-full blur-[100px] pointer-events-none" />

      {toast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-brand-card border border-brand-red/40 text-brand-cream font-condensed text-[12px] tracking-[2px] uppercase px-6 py-3 z-[9000] clip-btn whitespace-nowrap">
          {toast}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left info */}
          <div className={`reveal-left ${inView ? 'visible' : ''}`}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-7 h-px bg-brand-red" />
              <span className="font-condensed font-bold text-[11px] tracking-[4px] uppercase text-brand-red">Get In Touch</span>
            </div>
            <h2 className="font-bebas leading-none text-brand-cream mb-4" style={{ fontSize: 'clamp(36px,6vw,80px)' }}>
              START YOUR <span className="text-brand-red">JOURNEY</span>
            </h2>
            <p className="text-brand-muted max-w-sm leading-relaxed text-[15px] mb-8 md:mb-10">
              Fill in your details and our team will contact you within 2 hours to schedule your free assessment.
            </p>
            <div className="flex flex-col gap-3">
              {info.map(item => (
                <div key={item.label} className="flex items-start gap-4 p-4 bg-brand-card border border-brand-border hover:border-brand-red/30 transition-colors duration-300">
                  <span className="text-xl flex-shrink-0 mt-0.5">{item.icon}</span>
                  <div>
                    <div className="font-condensed text-[10px] tracking-[3px] uppercase text-brand-muted">{item.label}</div>
                    <div className="text-sm text-brand-cream mt-0.5">{item.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right form */}
          <div className={`reveal-right ${inView ? 'visible' : ''}`}>
            {submitted ? (
              <div className="bg-brand-card border border-brand-red/30 p-12 md:p-16 text-center clip-card" style={{ boxShadow: '0 0 40px rgba(232,0,29,0.12)' }}>
                <div className="text-5xl mb-4">🔥</div>
                <div className="font-bebas text-brand-red mb-3" style={{ fontSize: 'clamp(32px,5vw,48px)' }}>YOU'RE IN!</div>
                <p className="text-brand-muted text-[15px] leading-relaxed mb-6">
                  Our team will call you within 2 hours. Welcome to the <strong className="text-brand-cream">APEX family!</strong>
                </p>
                <button onClick={() => { setSubmitted(false); setForm({ name:'',phone:'',email:'',goal:'',plan:'',message:'' }) }}
                  className="font-condensed font-bold text-[12px] tracking-[3px] uppercase text-brand-cream border border-brand-cream/20 clip-btn px-8 py-3 hover:border-brand-red/50 hover:text-brand-red transition-colors duration-300">
                  SUBMIT ANOTHER →
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
                  <div>
                    <input type="text" className={inputCls('name')} placeholder="Your Name *"
                      value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                    {errors.name && <p className="text-brand-red text-[11px] mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <input type="tel" className={inputCls('phone')} placeholder="Phone Number *"
                      value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                    {errors.phone && <p className="text-brand-red text-[11px] mt-1">{errors.phone}</p>}
                  </div>
                </div>
                <div>
                  <input type="email" className={inputCls('email')} placeholder="Email Address *"
                    value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                  {errors.email && <p className="text-brand-red text-[11px] mt-1">{errors.email}</p>}
                </div>
                <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
                  {[
                    { id: 'goal', label: 'Select Your Goal', opts: ['Weight Loss','Muscle Gain','Strength Training','Endurance & Cardio','General Fitness','Sports Performance'] },
                    { id: 'plan', label: 'Interested Plan', opts: ['Starter — ₹999/month','Elite — ₹1,799/month','Legend — ₹2,999/month','Not Sure Yet'] },
                  ].map(s => (
                    <select key={s.id}
                      className="w-full bg-brand-card border border-brand-border text-brand-cream font-barlow text-[14px] px-4 py-4 outline-none focus:border-brand-red/50 transition-colors duration-300 appearance-none cursor-pointer"
                      style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%238a8a8a'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center' }}
                      value={form[s.id]} onChange={e => setForm({ ...form, [s.id]: e.target.value })}>
                      <option value="" className="bg-brand-black">{s.label}</option>
                      {s.opts.map(o => <option key={o} value={o} className="bg-brand-black">{o}</option>)}
                    </select>
                  ))}
                </div>
                <textarea rows={4} className="w-full bg-brand-card border border-brand-border text-brand-cream font-barlow text-[14px] px-4 py-4 outline-none focus:border-brand-red/50 transition-colors duration-300 resize-none placeholder:text-brand-muted/40"
                  placeholder="Any questions or specific requirements?"
                  value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                <button onClick={handleSubmit}
                  className="w-full font-condensed font-bold text-[14px] tracking-[3px] uppercase bg-brand-red text-brand-black clip-btn py-5 hover:bg-brand-cream transition-colors duration-300 active:scale-[0.99]">
                  CLAIM FREE TRIAL SESSION 🔥
                </button>
                <p className="text-center text-brand-muted text-[12px]">No credit card required. 7-day free trial. Cancel anytime.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
