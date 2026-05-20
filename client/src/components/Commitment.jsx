import { useScrollAnimation } from '../hooks/useScrollAnimation'

const commitments = [
  {
    num: '01',
    title: 'Timely & Safe Delivery',
    desc: 'Every consignment reaches its destination on schedule and in perfect condition. We treat every delivery with the same care we\'d give our own goods.',
    icon: '⏱️',
  },
  {
    num: '02',
    title: 'Long-Term Client Relationships',
    desc: 'We don\'t just move goods — we build partnerships. Our clients return because they trust us, and we go the extra mile to keep earning that trust every day.',
    icon: '🤝',
  },
  {
    num: '03',
    title: 'Continuous Improvement',
    desc: 'From route planning to vehicle maintenance, we constantly refine our logistics operations to deliver better outcomes for every client we serve.',
    icon: '📈',
  },
]

export default function Commitment() {
  const { ref, visible } = useScrollAnimation()

  return (
    <section id="commitment" className="relative bg-navy py-24 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      {/* Left accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-gold/60 to-transparent" />

      {/* Large decorative number */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none overflow-hidden">
        <span className="font-condensed font-black text-[20vw] text-white/[0.02] leading-none">KTS</span>
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-gold">04</span>
          <span className="block w-6 h-px bg-gold/50" />
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-gold">Our Promise</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-16">
          <h2 className="font-condensed font-black text-[clamp(3rem,8vw,6rem)] uppercase leading-none tracking-tight">
            <span className={`block transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>Our</span>
            <span className={`block text-stroke-gold transition-all duration-700 delay-100 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>Commitment</span>
          </h2>
          <p className={`font-body font-light text-steel max-w-sm text-sm leading-relaxed transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Three pillars that define how we work and why clients have trusted us for over a decade.
          </p>
        </div>

        <div className="space-y-2">
          {commitments.map(({ num, title, desc, icon }, i) => (
            <div
              key={num}
              className={`group flex items-stretch overflow-hidden transition-all duration-500 hover:translate-x-2 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${200 + i * 120}ms` }}
            >
              {/* Number column */}
              <div className="flex-shrink-0 w-16 sm:w-20 bg-gold group-hover:bg-gold-light transition-colors duration-300 flex items-center justify-center">
                <span className="font-condensed font-black text-xl text-navy">{num}</span>
              </div>

              {/* Content */}
              <div className="flex-1 bg-navy-3 group-hover:bg-navy-4 border border-l-0 border-gold/10 group-hover:border-gold/30 transition-all duration-300 px-6 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="text-3xl flex-shrink-0">{icon}</div>
                <div className="flex-1">
                  <h3 className="font-condensed font-black text-xl sm:text-2xl uppercase tracking-tight mb-1.5">
                    {title}
                  </h3>
                  <p className="font-body font-light text-steel text-sm leading-relaxed max-w-2xl">{desc}</p>
                </div>
                {/* Arrow */}
                <div className="hidden sm:flex flex-shrink-0 w-10 h-10 border border-gold/20 items-center justify-center text-gold/40 group-hover:border-gold group-hover:text-gold group-hover:bg-gold/10 transition-all duration-300">
                  →
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
