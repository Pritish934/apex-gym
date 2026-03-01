"use client";
import { useEffect, useRef, useState } from "react";

function useInView(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return visible;
}

function AnimatedNumber({ target, suffix = "", prefix = "" }) {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const visible = useInView(ref);

  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const duration = 1800;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [visible, target]);

  return (
    <span ref={ref} className="font-bebas text-[clamp(60px,8vw,100px)] text-red stat-glow leading-none">
      {prefix}{current.toLocaleString()}{suffix}
    </span>
  );
}

export default function Stats() {
  const stats = [
    { target: 5000, suffix: "+", label: "Active Members", desc: "and growing every week" },
    { target: 97, suffix: "%", label: "Success Rate", desc: "members reach their goals" },
    { target: 50, suffix: "+", label: "Expert Trainers", desc: "certified and passionate" },
    { target: 8, suffix: "", label: "Years Strong", desc: "of transforming lives in Kolkata" },
  ];

  const sectionRef = useRef(null);
  const visible = useInView(sectionRef);

  return (
    <section id="results" ref={sectionRef} className="py-28 border-b border-white/5 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-red/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 fade-up ${visible ? "visible" : ""}`}>
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-red" />
            <span className="font-condensed font-bold text-xs tracking-[5px] uppercase text-red">Our Numbers</span>
            <div className="h-[1px] w-12 bg-red" />
          </div>
          <h2 className="font-bebas text-[clamp(50px,7vw,90px)] text-cream leading-none">
            Results That <span className="text-red">Speak</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(({ target, suffix, label, desc }, i) => (
            <div
              key={label}
              className={`text-center p-8 border border-white/5 hover:border-red/30 transition-all duration-500 group fade-up ${visible ? "visible" : ""}`}
              style={{ transitionDelay: `${i * 0.1}s`, animationDelay: `${i * 0.1}s` }}
            >
              <AnimatedNumber target={target} suffix={suffix} />
              <div className="h-[1px] w-12 bg-red mx-auto my-4 group-hover:w-20 transition-all duration-500" />
              <p className="font-condensed font-bold text-sm tracking-[2px] uppercase text-cream mb-1">{label}</p>
              <p className="font-barlow text-sm text-muted">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
