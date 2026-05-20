import { useScrollAnimation } from '../hooks/useScrollAnimation'
import truckImg from '../assets/truck.jpeg'

const specs = [
  { label: 'Vehicle Type',  value: '32 Ft Truck', sub: 'Close Body Container' },
  { label: 'Body Style',    value: 'Closed Body', sub: 'Fully enclosed cargo area' },
  { label: 'Cargo Length',  value: '32 Feet',     sub: 'High-capacity loading space' },
  { label: 'Load Type',     value: 'FMCG Goods',  sub: 'Packaged consumer products' },
  { label: 'Base Location', value: 'Jammu, J&K',  sub: 'Main Road Digiana' },
  { label: 'In Service',    value: 'Since 2014',  sub: '10+ years of operation' },
]

export default function Fleet() {
  const { ref, visible } = useScrollAnimation()

  return (
    <section id="fleet" className="relative bg-navy py-24 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      {/* Background ghost text */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none select-none">
        <span className="font-condensed font-black text-[18vw] uppercase text-white/[0.02] leading-none whitespace-nowrap">
          Fleet
        </span>
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-gold">02</span>
          <span className="block w-6 h-px bg-gold/50" />
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-gold">Our Fleet</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-12">
          <h2 className="font-condensed font-black text-[clamp(3rem,8vw,6rem)] uppercase leading-none tracking-tight">
            <span className={`block transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>Built to</span>
            <span className={`block text-stroke-gold transition-all duration-700 delay-100 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>Deliver</span>
          </h2>
          <p className={`font-body font-light text-steel max-w-xs text-sm leading-relaxed transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Our trucks are purpose-built for FMCG goods — fully enclosed, road-ready, and maintained to the highest standards.
          </p>
        </div>

        {/* Main layout: image left, specs right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mb-2">

          {/* Truck photo */}
          <div
            className={`relative overflow-hidden transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
          >
            <img
              src={truckImg}
              alt="KTS 32ft Close Body Truck"
              className="w-full h-full object-contain min-h-[300px] lg:min-h-[420px]"
            />
            {/* Overlay badge */}
            <div className="absolute bottom-0 left-0 right-0">
              <div className="diagonal-stripe h-1 opacity-80" />
              <div className="bg-navy/85 backdrop-blur-sm px-6 py-4 flex items-center justify-between">
                <div>
                  <div className="font-condensed font-black text-2xl text-white">Ashok Leyland 1920</div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-gold">32 Ft · Close Body Container</div>
                </div>
                <div className="font-condensed font-black text-5xl text-gold/20 leading-none select-none">KTS</div>
              </div>
            </div>
          </div>

          {/* Spec grid */}
          <div
            className={`grid grid-cols-2 gap-px bg-gold/10 transition-all duration-700 delay-300 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
          >
            {specs.map(({ label, value, sub }, i) => (
              <div
                key={label}
                className="bg-navy-3 hover:bg-navy-4 transition-colors duration-200 p-5 flex flex-col justify-between group"
              >
                <div className="font-mono text-[9px] tracking-[0.25em] uppercase text-gold/70 mb-2 group-hover:text-gold transition-colors">{label}</div>
                <div>
                  <div className="font-condensed font-bold text-xl text-white uppercase leading-tight">{value}</div>
                  <div className="font-body text-xs text-steel-2 mt-1">{sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom feature strip */}
        <div
          className={`flex flex-col sm:flex-row gap-px bg-gold/10 transition-all duration-700 delay-400 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {[
            { icon: '🔒', text: 'Fully Enclosed & Secure' },
            { icon: '🌧️', text: 'All-Weather Protected' },
            { icon: '📋', text: 'Proper Documentation' },
            { icon: '🔧', text: 'Regularly Maintained' },
          ].map(({ icon, text }) => (
            <div key={text} className="flex-1 bg-navy-3 hover:bg-forest/20 transition-colors duration-200 flex items-center gap-3 px-5 py-4">
              <span className="text-xl">{icon}</span>
              <span className="font-condensed font-semibold text-sm uppercase tracking-wide text-steel">{text}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
