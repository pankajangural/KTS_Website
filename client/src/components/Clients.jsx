import { useScrollAnimation } from '../hooks/useScrollAnimation'

const clients = [
  {
    idx: '01',
    icon: '🍿',
    name: 'Haldiram Snacks',
    type: 'Snacks & Namkeen',
    desc: 'One of India\'s most beloved snack brands — trusted KTS for reliable distribution of their products across the Jammu region.',
    tag: 'FMCG Partner',
    color: 'border-gold/30 hover:border-gold',
    accent: 'bg-gold/5',
  },
  {
    idx: '02',
    icon: '🍪',
    name: 'Priya Gold Biscuits',
    type: 'Biscuits & Bakery',
    desc: 'A leading biscuit manufacturer relying on KTS for consistent, damage-free delivery of their packaged bakery range.',
    tag: 'FMCG Partner',
    color: 'border-forest/30 hover:border-forest-light',
    accent: 'bg-forest/5',
  },
  {
  idx: '03',
  icon: '🚚',
  name: 'Delhivery',
  type: 'Logistics & Courier',
  desc: 'Partnering with one of India\'s largest logistics networks, KTS supports Delhivery\'s last-mile and regional freight operations across Jammu.',
  tag: 'Logistics Partner',
  color: 'border-gold/30 hover:border-gold',
  accent: 'bg-gold/5',
},
]

export default function Clients() {
  const { ref, visible } = useScrollAnimation()

  return (
    <section id="clients" className="relative bg-navy-2 py-24 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-gold">03</span>
          <span className="block w-6 h-px bg-gold/50" />
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-gold">Trusted By</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-16">
          <h2 className="font-condensed font-black text-[clamp(3rem,8vw,6rem)] uppercase leading-none tracking-tight">
            <span className={`block transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>Our</span>
            <span className={`block text-stroke-gold transition-all duration-700 delay-100 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>Clients</span>
          </h2>
          <p className={`font-body font-light text-steel max-w-sm text-sm leading-relaxed transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            India's leading FMCG companies place their trust in KTS for safe, timely, and professional distribution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {clients.map(({ idx, icon, name, type, desc, tag, color, accent }, i) => (
            <div
              key={name}
              className={`relative overflow-hidden border ${color} ${accent} bg-navy-3 p-8 lg:p-10 group transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${200 + i * 150}ms` }}
            >
              {/* Ghost index */}
              <div className="absolute top-0 right-0 font-condensed font-black text-[7rem] text-white/[0.03] leading-none select-none translate-x-4 -translate-y-4">
                {idx}
              </div>

              {/* Tag */}
              <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 px-3 py-1 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-gold">{tag}</span>
              </div>

              {/* Icon + Name */}
              <div className="flex items-center gap-4 mb-5">
                <div className="w-16 h-16 bg-navy-2 border border-white/10 flex items-center justify-center text-3xl group-hover:border-gold/40 transition-colors duration-300 flex-shrink-0">
                  {icon}
                </div>
                <div>
                  <div className="font-condensed font-black text-2xl uppercase tracking-widest leading-tight">{name}</div>
                  <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-steel-2 mt-0.5">{type}</div>
                </div>
              </div>

              <p className="font-body font-light text-steel text-sm leading-relaxed relative z-10">{desc}</p>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-gold/0 via-gold/50 to-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>

        {/* Trust badge strip */}
        <div
          className={`mt-4 bg-navy-3 border border-gold/10 px-8 py-5 flex flex-col sm:flex-row items-center gap-6 transition-all duration-700 delay-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="font-mono text-[9px] tracking-[0.25em] uppercase text-gold flex-shrink-0">Why They Choose KTS</div>
          <div className="h-px w-12 bg-gold/30 hidden sm:block" />
          <div className="flex flex-wrap gap-4 justify-center sm:justify-start">
            {['Damage-free delivery', 'Consistent schedules', 'Professional handling', 'Trusted since 2014'].map(t => (
              <span key={t} className="flex items-center gap-2 font-body text-xs text-steel">
                <span className="text-gold text-base">✓</span> {t}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
