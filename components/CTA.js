"use client";
import { useEffect, useRef, useState } from "react";

function useInView(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return visible;
}

export default function CTA() {
  const ref = useRef(null);
  const visible = useInView(ref);
  const [formState, setFormState] = useState({ name: "", phone: "", goal: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formState.name && formState.phone) setSubmitted(true);
  };

  return (
    <section ref={ref} className="py-28 relative overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 bg-gradient-to-br from-red/8 via-transparent to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-red/6 blur-[150px] rounded-full pointer-events-none" />

      {/* Corner deco */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t border-l border-red/30" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b border-r border-red/30" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div className={`fade-up ${visible ? "visible" : ""}`}>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-red" />
              <span className="font-condensed font-bold text-xs tracking-[5px] uppercase text-red">Free Trial</span>
            </div>
            <h2 className="font-bebas text-[clamp(50px,6vw,80px)] text-cream leading-none mb-6">
              Start Your<br /><span className="text-red">7-Day</span><br />Free Trial
            </h2>
            <p className="font-barlow text-[#808080] leading-relaxed mb-8">
              No commitment. No credit card. Just show up, train hard, and see why thousands of Kolkatans call APEX their second home.
            </p>
            <div className="flex flex-col gap-3">
              {["Full gym access for 7 days", "Free fitness assessment", "One complimentary PT session", "No obligation — cancel anytime"].map(item => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-red flex-shrink-0" />
                  <span className="font-barlow text-sm text-[#a0a0a0]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Form */}
          <div className={`fade-up ${visible ? "visible" : ""}`} style={{ transitionDelay: "0.2s" }}>
            {submitted ? (
              <div className="border border-red/30 bg-red/5 p-12 text-center">
                <div className="w-16 h-16 border-2 border-red flex items-center justify-center mx-auto mb-6">
                  <span className="text-red text-3xl font-bebas">✓</span>
                </div>
                <h3 className="font-bebas text-4xl text-cream mb-3">You're In!</h3>
                <p className="font-barlow text-muted text-sm">We'll call you within 30 minutes to confirm your free trial. Get ready to transform!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="border border-white/10 bg-[#0d0d0d] p-8 flex flex-col gap-5">
                <h3 className="font-bebas text-3xl text-cream mb-2">Claim Your Free Trial</h3>

                <div>
                  <label className="font-condensed font-bold text-xs tracking-[2px] uppercase text-muted mb-2 block">Full Name *</label>
                  <input
                    type="text"
                    placeholder="Arjun Sharma"
                    value={formState.name}
                    onChange={e => setFormState(s => ({ ...s, name: e.target.value }))}
                    required
                    className="w-full bg-[#0a0a0a] border border-white/10 focus:border-red px-4 py-3 font-barlow text-sm text-cream placeholder-muted outline-none transition-colors duration-300"
                  />
                </div>

                <div>
                  <label className="font-condensed font-bold text-xs tracking-[2px] uppercase text-muted mb-2 block">Phone Number *</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formState.phone}
                    onChange={e => setFormState(s => ({ ...s, phone: e.target.value }))}
                    required
                    className="w-full bg-[#0a0a0a] border border-white/10 focus:border-red px-4 py-3 font-barlow text-sm text-cream placeholder-muted outline-none transition-colors duration-300"
                  />
                </div>

                <div>
                  <label className="font-condensed font-bold text-xs tracking-[2px] uppercase text-muted mb-2 block">Your Goal</label>
                  <select
                    value={formState.goal}
                    onChange={e => setFormState(s => ({ ...s, goal: e.target.value }))}
                    className="w-full bg-[#0a0a0a] border border-white/10 focus:border-red px-4 py-3 font-barlow text-sm text-cream outline-none transition-colors duration-300 appearance-none"
                  >
                    <option value="" className="bg-[#0a0a0a]">Select your primary goal</option>
                    <option value="weightloss" className="bg-[#0a0a0a]">Weight Loss</option>
                    <option value="muscle" className="bg-[#0a0a0a]">Build Muscle</option>
                    <option value="fitness" className="bg-[#0a0a0a]">General Fitness</option>
                    <option value="performance" className="bg-[#0a0a0a]">Athletic Performance</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="clip-btn mt-2 bg-red py-4 font-condensed font-bold text-sm tracking-[3px] uppercase text-black hover:bg-cream transition-colors duration-300 animate-pulse-glow"
                >
                  Claim Free Trial Now
                </button>
                <p className="font-barlow text-xs text-muted text-center">No spam. We'll call you once to schedule.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
