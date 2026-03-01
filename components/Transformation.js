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

const transformations = [
  { name: "Rahul K.", time: "12 Weeks", lost: "18 kg", gained: "8 kg muscle", tagline: "From 96kg to 78kg" },
  { name: "Sneha M.", time: "8 Weeks", lost: "12 kg", gained: "6 kg muscle", tagline: "From 76kg to 64kg" },
  { name: "Vikram S.", time: "16 Weeks", lost: "22 kg", gained: "11 kg muscle", tagline: "From 110kg to 88kg" },
];

const benefits = [
  { label: "Strength Increase", value: 85 },
  { label: "Fat Loss", value: 92 },
  { label: "Endurance Gain", value: 78 },
  { label: "Mental Well-being", value: 96 },
];

export default function Transformation() {
  const ref = useRef(null);
  const visible = useInView(ref);

  return (
    <section ref={ref} className="py-28 border-b border-white/5 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red/4 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left */}
          <div className={`fade-up ${visible ? "visible" : ""}`}>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-red" />
              <span className="font-condensed font-bold text-xs tracking-[5px] uppercase text-red">Real Transformations</span>
            </div>
            <h2 className="font-bebas text-[clamp(50px,6vw,80px)] text-cream leading-none mb-6">
              Real People.<br /><span className="text-red">Real Results.</span>
            </h2>
            <p className="font-barlow text-[#808080] leading-relaxed mb-10 max-w-sm">
              Every body is different. Every journey is unique. But one thing is the same — our members get results. Here's the proof.
            </p>

            {/* Progress Bars */}
            <div className="flex flex-col gap-6">
              {benefits.map((b, i) => (
                <div key={b.label}>
                  <div className="flex justify-between mb-2">
                    <span className="font-condensed font-bold text-xs tracking-[2px] uppercase text-cream">{b.label}</span>
                    <span className="font-condensed font-bold text-xs text-red">{b.value}%</span>
                  </div>
                  <div className="h-[2px] bg-white/5 w-full">
                    <div
                      className="h-full bg-red transition-all duration-1000 ease-out"
                      style={{
                        width: visible ? `${b.value}%` : "0%",
                        transitionDelay: `${0.3 + i * 0.15}s`,
                        boxShadow: "0 0 10px rgba(232,0,29,0.5)"
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Transformation Cards */}
          <div className={`grid gap-4 fade-up ${visible ? "visible" : ""}`} style={{ transitionDelay: "0.2s" }}>
            {transformations.map((t, i) => (
              <div
                key={t.name}
                className="group relative p-6 border border-white/5 hover:border-red/30 bg-[#0d0d0d] transition-all duration-400 flex items-center gap-6"
              >
                {/* Avatar */}
                <div className="w-16 h-16 rounded-full bg-red/10 border border-red/20 flex items-center justify-center flex-shrink-0 font-bebas text-red text-xl">
                  {t.name.split(" ").map(w => w[0]).join("")}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bebas text-2xl text-cream group-hover:text-red transition-colors">{t.name}</h4>
                    <span className="font-condensed font-bold text-xs tracking-[2px] text-muted border border-white/10 px-3 py-1">{t.time}</span>
                  </div>
                  <p className="font-condensed font-bold text-xs tracking-[1px] uppercase text-muted mb-2">{t.tagline}</p>
                  <div className="flex gap-4">
                    <span className="font-barlow text-sm text-red font-semibold">−{t.lost} fat</span>
                    <span className="text-muted text-sm">·</span>
                    <span className="font-barlow text-sm text-green-400 font-semibold">+{t.gained}</span>
                  </div>
                </div>

                {/* Hover accent */}
                <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-red scale-y-0 group-hover:scale-y-100 transition-transform duration-400 origin-bottom" />
              </div>
            ))}

            {/* CTA Card */}
            <div className="p-6 border border-red/20 bg-red/5 text-center">
              <p className="font-condensed font-bold text-xs tracking-[3px] uppercase text-red mb-2">Your turn</p>
              <p className="font-barlow text-sm text-muted mb-4">Join 5000+ members who have already transformed their lives</p>
              <a href="#pricing" className="clip-btn-sm bg-red px-8 py-3 font-condensed font-bold text-xs tracking-[3px] uppercase text-black hover:bg-cream transition-colors inline-block">
                Start Today
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
