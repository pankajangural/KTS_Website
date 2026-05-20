import { useScrollAnimation } from '../hooks/useScrollAnimation'

function SectionLabel({ number, label }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-gold">{number}</span>
      <span className="block w-6 h-px bg-gold/50" />
      <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-gold">{label}</span>
    </div>
  )
}

export default function Services() {
  const { ref, visible } = useScrollAnimation()

  const features = [
    { icon: '📦', title: 'Covered Cargo', desc: 'Fully enclosed 32 ft container body protects goods from weather and damage throughout transit.' },
    { icon: '🛣️', title: 'Regional Routes', desc: 'Operating across J&K and beyond from our Jammu base, covering key distribution corridors.' },
    { icon: '🏭', title: 'FMCG Specialists', desc: 'Deep experience handling packaged snacks, biscuits and consumer goods with care and precision.' },
    { icon: '⏱️', title: 'On-Time Delivery', desc: 'Schedule-aligned dispatch synced with client warehouse and distribution operations.' },
  ]

  return (
    <section id="services" className="relative bg-navy-2 py-24 overflow-hidden">
      {/* BG accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-forest/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-crimson/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionLabel number="01" label="What We Do" />

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <h2 className="font-condensed font-black text-[clamp(3rem,8vw,6rem)] uppercase leading-none tracking-tight">
            <span className={`block transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              Our
            </span>
            <span className={`block text-stroke-gold transition-all duration-700 delay-100 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              Services
            </span>
          </h2>
          <p className={`font-body font-light text-steel max-w-sm leading-relaxed text-sm transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            End-to-end goods transportation built on reliability, trust, and over a decade of logistics experience across the Jammu region.
          </p>
        </div>

        {/* Main service card */}
        <div className={`relative overflow-hidden border-l-4 border-gold bg-navy-3 p-8 lg:p-12 mb-6 transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-[60px]" />
          <div className="absolute bottom-0 right-0">
            <span className="font-condensed font-black text-[8rem] text-gold/5 leading-none select-none">01</span>
          </div>
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center gap-8">
            <div className="text-5xl">🚛</div>
            <div className="flex-1">
              <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-gold mb-2">Primary Service</div>
              <h3 className="font-condensed font-black text-3xl lg:text-4xl uppercase tracking-tight mb-3">
                Goods Transportation
              </h3>
              <p className="font-body font-light text-steel leading-relaxed max-w-xl">
                Full-scale goods movement using our fleet of 32-foot close body container trucks.
                From loading at origin to delivery at destination — secure, weather-protected,
                and handled by experienced professionals every step of the way.
              </p>
            </div>
            <div className="flex-shrink-0">
              <div className="clip-chevron bg-gold/10 border border-gold/30 px-6 py-4 text-center">
                <div className="font-condensed font-black text-3xl text-gold">32 FT</div>
                <div className="font-mono text-[9px] tracking-widest uppercase text-steel mt-1">Container</div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gold/10">
          {features.map(({ icon, title, desc }, i) => (
            <div
              key={title}
              className={`bg-navy-3 p-6 hover:bg-navy-4 transition-all duration-300 group border-t-2 border-transparent hover:border-gold transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${300 + i * 80}ms` }}
            >
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-200">{icon}</div>
              <h4 className="font-condensed font-bold text-lg uppercase tracking-wide mb-2">{title}</h4>
              <p className="font-body font-light text-steel text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
