import { useState, useEffect } from 'react'
import logo from '../assets/logo.png'

const links = [
  { href: '#services',   label: 'Services'   },
  { href: '#fleet',      label: 'Fleet'      },
  { href: '#clients',    label: 'Clients'    },
  { href: '#commitment', label: 'Commitment' },
  { href: '#contact',    label: 'Contact'    },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-navy/95 backdrop-blur-md border-b border-gold/20 shadow-[0_4px_40px_rgba(0,0,0,0.5)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16">

        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-gold/40 group-hover:border-gold transition-colors duration-300">
            <img src={logo} alt="KTS Logo" className="w-full h-full object-cover" />
          </div>
          <div className="leading-tight">
            <div className="font-condensed font-900 text-lg tracking-widest text-gold uppercase leading-none">KTS</div>
            <div className="font-mono text-[9px] tracking-[0.2em] text-steel uppercase">Kalika Transport Service</div>
          </div>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className="font-condensed font-semibold text-sm tracking-widest uppercase text-steel hover:text-gold transition-colors duration-200 relative group"
              >
                {label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="tel:+919906184722"
          className="hidden md:flex items-center gap-2 clip-chevron bg-gold text-navy font-condensed font-bold text-sm tracking-widest uppercase px-5 py-2.5 hover:bg-gold-light transition-colors duration-200"
        >
          <span>Call Now</span>
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-gold transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-gold transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-gold transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${menuOpen ? 'max-h-96 border-b border-gold/20' : 'max-h-0'}`}>
        <div className="bg-navy-2/98 backdrop-blur-md px-6 py-4 flex flex-col gap-1">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="font-condensed font-bold text-base tracking-widest uppercase text-steel hover:text-gold py-2.5 border-b border-white/5 transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href="tel:+919018494777"
            className="mt-3 inline-flex justify-center clip-chevron bg-gold text-navy font-condensed font-bold text-sm tracking-widest uppercase px-5 py-3"
          >
            Call Now
          </a>
        </div>
      </div>
    </nav>
  )
}
