import truckImg from '../assets/truck.jpeg'
import logo from '../assets/logo.png'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-end overflow-hidden"
    >
      {/* Full-bleed truck image */}
      <div className="absolute inset-0 z-0">
        <img
          src={truckImg}
          alt="KTS 32ft Close Body Truck"
          className="w-full h-full object-cover object-center"
        />
        {/* Multi-layer darkening */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-transparent to-navy/40" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 z-0 grid-bg opacity-30" />

      {/* Diagonal hazard stripe — top edge accent */}
      <div className="absolute top-0 left-0 right-0 h-1 z-10 diagonal-stripe opacity-70" />

      {/* Animated bottom road stripe */}
      <div className="absolute bottom-[0px] left-0 right-0 h-[3px] z-10 hazard-animate opacity-40" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-10 pb-20 pt-28">

        {/* Tag line */}
        <div
          className="flex items-center gap-3 mb-6 opacity-0 animate-fade-up animate-delay-100"
          style={{ animationFillMode: 'forwards' }}
        >
          <span className="block w-10 h-px bg-gold" />
          <span className="font-mono text-gold text-[11px] sm:text-base tracking-[0.35em] uppercase font-bold">
            Established 2014 · Jammu, J&K
          </span>
        </div>

        {/* Logo + Title lockup */}
        <div
          className="flex items-start gap-6 mb-6 opacity-0 animate-fade-up animate-delay-200"
          style={{ animationFillMode: 'forwards' }}
        >
          <img
            src={logo}
            alt="KTS Logo"
            className="hidden sm:block w-24 h-24 lg:w-32 lg:h-32 rounded-full border-2 border-gold/50 shadow-[0_0_40px_rgba(200,148,26,0.3)] object-cover flex-shrink-0"
          />
          <div>
            <h1 className="font-condensed font-black text-[clamp(4rem,13vw,10rem)] leading-[0.85] tracking-tight uppercase">
              <span className="block text-white">Kalika</span>
              <span className="block text-stroke-gold">Transport</span>
              <span className="block text-white">Service</span>
            </h1>
          </div>
        </div>

        {/* Sub heading */}
        <p
          className="font-condensed font-semibold text-xl lg:text-2xl tracking-[0.3em] uppercase text-steel mb-3 opacity-0 animate-fade-up animate-delay-300"
          style={{ animationFillMode: 'forwards' }}
        >
          Moving Jammu. Moving India.
        </p>

        <p
          className="font-body font-light text-steel text-base lg:text-lg max-w-xl leading-relaxed mb-10 opacity-0 animate-fade-up animate-delay-400"
          style={{ animationFillMode: 'forwards' }}
        >
          Professional goods transportation trusted by India's leading FMCG brands.
          Over a decade of safe, on-time deliveries from Jammu.
        </p>

        {/* Stats row */}
        <div
          className="flex flex-wrap gap-8 mb-10 opacity-0 animate-fade-up animate-delay-500"
          style={{ animationFillMode: 'forwards' }}
        >
          {[
            { num: '10+', label: 'Years Active' },
            { num: '32 Ft', label: 'Close Body Trucks' },
            { num: '2+', label: 'Major FMCG Clients' },
          ].map(({ num, label }) => (
            <div key={label} className="flex flex-col">
              <span className="font-condensed font-black text-4xl text-gold leading-none">{num}</span>
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-steel-2 mt-1">{label}</span>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div
          className="flex flex-wrap gap-4 opacity-0 animate-fade-up animate-delay-600"
          style={{ animationFillMode: 'forwards' }}
        >
          <a
            href="#contact"
            className="clip-chevron bg-gold hover:bg-gold-light text-navy font-condensed font-bold text-sm tracking-widest uppercase px-8 py-3.5 transition-all duration-200 hover:translate-x-1"
          >
            Contact Us →
          </a>
          <a
            href="#fleet"
            className="flex items-center gap-2 border border-gold/40 hover:border-gold text-gold font-condensed font-bold text-sm tracking-widest uppercase px-8 py-3.5 transition-all duration-200"
          >
            View Our Fleet
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 opacity-50">
        <span className="font-mono text-[9px] tracking-widest uppercase text-gold">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  )
}
