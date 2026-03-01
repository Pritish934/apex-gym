export default function Footer() {
  const links = ['Programs', 'BMI Calculator', 'Trainers', 'Pricing', 'Results', 'Contact']
  const anchors = ['#programs', '#bmi', '#trainers', '#pricing', '#testimonials', '#contact']

  return (
    <footer className="bg-brand-black border-t border-brand-border pt-14 md:pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">

          {/* Brand — full width on mobile */}
          <div className="col-span-2 md:col-span-2">
            <div className="font-bebas tracking-[4px] text-brand-cream mb-3" style={{ fontSize: 'clamp(28px,4vw,40px)' }}>
              APE<span className="text-brand-red">X</span>
            </div>
            <p className="text-brand-muted text-[14px] leading-relaxed max-w-xs mb-5">
              Kolkata's most elite fitness destination. We don't just build bodies — we forge champions.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Instagram', 'Facebook', 'YouTube', 'Twitter'].map(s => (
                <a key={s} href="#" className="font-condensed text-[10px] tracking-[2px] uppercase text-brand-muted border border-brand-border px-3 py-2 hover:border-brand-red/50 hover:text-brand-red transition-colors duration-300">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="font-condensed font-bold text-[11px] tracking-[4px] uppercase text-brand-cream mb-4">Quick Links</div>
            <ul className="flex flex-col gap-2">
              {links.map((l, i) => (
                <li key={l}>
                  <a href={anchors[i]} className="text-[14px] text-brand-muted hover:text-brand-red transition-colors duration-200">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <div className="font-condensed font-bold text-[11px] tracking-[4px] uppercase text-brand-cream mb-4">Hours</div>
            <div className="flex flex-col gap-2 text-[14px]">
              {[['Mon–Fri', '5AM–11PM'], ['Sat–Sun', '6AM–10PM']].map(([day, hrs]) => (
                <div key={day} className="flex justify-between gap-4">
                  <span className="text-brand-muted">{day}</span>
                  <span className="text-brand-cream">{hrs}</span>
                </div>
              ))}
              <div className="mt-3 p-3 bg-brand-red/[0.08] border border-brand-red/20">
                <div className="font-condensed text-[10px] tracking-[2px] uppercase text-brand-red">Elite & Legend</div>
                <div className="text-brand-cream text-[12px] mt-1">24/7 Unlimited Access</div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-brand-border pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-[12px] text-brand-muted">© 2024 APEX Gym Kolkata. All rights reserved.</p>
          <p className="text-[12px] text-brand-muted">Built by <span className="text-brand-red">Your Dev Name</span> · Next.js + Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}
