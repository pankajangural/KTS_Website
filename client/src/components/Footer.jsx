import logo from '../assets/logo.png'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-navy border-t border-gold/15 overflow-hidden">
      {/* Animated road stripe */}
      <div className="hazard-animate h-1 opacity-30" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Main footer row */}
        <div className="py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex items-center gap-4">
            <img src={logo} alt="KTS" className="w-12 h-12 rounded-full border border-gold/30 object-cover" />
            <div>
              <div className="font-condensed font-black text-xl uppercase tracking-widest text-gold leading-none">KTS</div>
              <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-steel-2 mt-0.5">Kalika Transport Service</div>
            </div>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap gap-6">
            {['Services', 'Fleet', 'Clients', 'Commitment', 'Contact'].map(label => (
              <a
                key={label}
                href={`#${label.toLowerCase()}`}
                className="font-condensed font-semibold text-xs tracking-widest uppercase text-steel-2 hover:text-gold transition-colors duration-200"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Phone */}
          <div className="flex flex-col gap-1">
            <a href="tel:+919906184777" className="font-condensed font-bold text-sm text-white hover:text-gold transition-colors">
              +91 9906184777
            </a>
            <a href="tel:+919018494777" className="font-condensed font-bold text-sm text-white hover:text-gold transition-colors">
              +91 9018494777
            </a>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="border-t border-white/5 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-[10px] tracking-[0.15em] uppercase text-steel-3">
            © {year} Kalika Transport Service · All Rights Reserved
          </p>
          <p className="font-mono text-[10px] tracking-[0.15em] uppercase text-steel-3">
            Est. 2014 · Main Road Digiana, Jammu, J&K
          </p>
        </div>
      </div>
    </footer>
  )
}
