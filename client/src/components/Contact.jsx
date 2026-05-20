import { useScrollAnimation } from '../hooks/useScrollAnimation'
import logo from '../assets/logo.png'

const contactItems = [
  {
    icon: '📍',
    label: 'Address',
    lines: ['Main Road Digiana,', 'Jammu, Jammu & Kashmir'],
    href: null,
  },
  {
    icon: '📞',
    label: 'Mobile',
    lines: ['+91 9018494777', '+91 9906143777', '+91 9796624777'],
    href: 'tel:+919018494777',
  },
  {
    icon: '✉️',
    label: 'Email',
    lines: ['kts97jammu@gmail.com'],
    href: 'mailto:kts97jammu@gmail.com',
  },
  {
    icon: '🕐',
    label: 'In Business Since',
    lines: ['Established 2014', '10+ years of service'],
    href: null,
  },
]

export default function Contact() {
  const { ref, visible } = useScrollAnimation()

  return (
    <section id="contact" className="relative bg-navy-2 py-24 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-forest/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-crimson/8 rounded-full blur-[100px] pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-gold">05</span>
          <span className="block w-6 h-px bg-gold/50" />
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-gold">Reach Us</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-16">
          <h2 className="font-condensed font-black text-[clamp(3rem,8vw,6rem)] uppercase leading-none tracking-tight">
            <span className={`block transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>Get In</span>
            <span className={`block text-stroke-gold transition-all duration-700 delay-100 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>Touch</span>
          </h2>
          <p className={`font-body font-light text-steel max-w-sm text-sm leading-relaxed transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Ready to move your goods? Reach out and we'll get your logistics sorted quickly and professionally.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* Contact info cards — take 2 cols */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactItems.map(({ icon, label, lines, href }, i) => (
              <div
                key={label}
                className={`group relative bg-navy-3 border border-gold/10 hover:border-gold/40 border-l-[3px] border-l-gold transition-all duration-300 p-6 hover:bg-navy-4 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${200 + i * 80}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="text-2xl mt-0.5 flex-shrink-0">{icon}</div>
                  <div>
                    <div className="font-mono text-[9px] tracking-[0.25em] uppercase text-gold mb-2">{label}</div>
                    {lines.map((line, li) => (
                      href && li === 0 ? (
                        <a
                          key={line}
                          href={href}
                          className="block font-body text-white underline hover:text-gold transition-colors duration-200 leading-relaxed"
                        >
                          {line}
                        </a>
                      ) : (
                        <p key={line} className="font-body font-light text-white/90 leading-relaxed text-sm">{line}</p>
                      )
                    ))}
                    {/* Second phone number special case */}
                    {label === 'Mobile' && (
                      <a href="tel:+9906184777" className="block font-body text-[16px] underline text-white hover:text-gold transition-colors duration-200 text-sm leading-relaxed">
                        +91 9906184777
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right panel: branding + CTA */}
          <div
            className={`bg-navy-3 border border-gold/10 flex flex-col justify-between p-8 relative overflow-hidden transition-all duration-700 delay-400 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
          >
            <div className="absolute bottom-0 right-0 pointer-events-none select-none">
              <span className="font-condensed font-black text-[8rem] text-white/[0.03] leading-none">KTS</span>
            </div>

            <div className="relative z-10">
              <img src={logo} alt="KTS Logo" className="w-20 h-20 rounded-full border-2 border-gold/40 mb-6 object-cover" />
              <h3 className="font-condensed font-black text-2xl uppercase tracking-tight mb-2">
                Kalika Transport Service
              </h3>
              <p className="font-body font-light text-steel text-sm leading-relaxed mb-6">
                Jammu's trusted name in goods transportation.
                Professional, reliable, and built on a decade of proven service.
              </p>

              {/* Call CTAs */}
              <div className="space-y-3">
                <a
                  href="tel:+919018494777"
                  className="flex items-center justify-between clip-chevron bg-gold hover:bg-gold-light text-navy font-condensed font-bold text-sm tracking-widest uppercase px-5 py-3.5 transition-colors duration-200 w-full"
                >
                  <span>📞 Call Now</span>
                  <span>→</span>
                </a>
                <a
                  href="mailto:kts97jammu@gmail.com"
                  className="flex items-center justify-between border border-gold/30 hover:border-gold text-gold font-condensed font-bold text-sm tracking-widest uppercase px-5 py-3.5 transition-colors duration-200 w-full"
                >
                  <span>✉️ Email Us</span>
                  <span>→</span>
                </a>
              </div>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-gold/10">
              <div className="font-mono text-[9px] tracking-[0.25em] uppercase text-steel-2">
                Est. 2014 · Main Road Digiana, Jammu
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
