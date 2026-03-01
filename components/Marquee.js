export default function MarqueeBanner() {
  const items = ['STRENGTH TRAINING','CARDIO','YOGA','CROSSFIT','BOXING','ZUMBA','PERSONAL TRAINING','NUTRITION','POWERLIFTING','HIIT']
  const doubled = [...items, ...items]
  return (
    <div className="bg-brand-red py-3 md:py-4 overflow-hidden" aria-hidden="true">
      <div className="flex whitespace-nowrap animate-marquee-scroll w-max">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center">
            <span className="font-bebas text-brand-black tracking-[3px] mx-5" style={{ fontSize: 'clamp(16px,2vw,20px)' }}>{item}</span>
            <span className="text-black/30 text-lg">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
