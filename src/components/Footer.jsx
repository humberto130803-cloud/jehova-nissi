import { MdLocationOn, MdPhone, MdAccessTime } from 'react-icons/md'
import siteConfig from '../siteConfig'

const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#horario', label: 'Horario' },
  { href: '#resenas', label: 'Reseñas' },
  { href: '#ubicacion', label: 'Ubicación' },
  { href: '#faq', label: 'Preguntas frecuentes' },
]

export default function Footer() {
  return (
    <footer className="bg-[#2E2E2E] text-white/80">
      <div className="max-w-6xl mx-auto px-4 py-14">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.jpg" alt="Jehová Nissi" className="h-10 w-10 rounded-full object-cover" />
              <div>
                <p className="font-heading font-bold text-white text-sm leading-tight">Escuela Y Guardería</p>
                <p className="font-heading font-extrabold text-[#A8D5E2] leading-tight">Jehová Nissi</p>
              </div>
            </div>
            <p className="font-body text-sm text-white/60 leading-relaxed max-w-xs">
              {siteConfig.description}
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="font-heading font-bold text-white mb-4">Navegación</p>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="font-body text-sm text-white/60 hover:text-[#A8D5E2] transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-heading font-bold text-white mb-4">Contacto</p>
            <div className="space-y-3">
              <div className="flex gap-3 items-start">
                <MdLocationOn className="text-[#A8D5E2] text-lg mt-0.5 flex-shrink-0" />
                <p className="font-body text-sm text-white/60 leading-relaxed">{siteConfig.address}</p>
              </div>
              <div className="flex gap-3 items-center">
                <MdPhone className="text-[#A8D5E2] text-lg flex-shrink-0" />
                <a href={`tel:${siteConfig.phone}`} className="font-body text-sm text-white/60 hover:text-[#A8D5E2] transition-colors">
                  {siteConfig.phone}
                </a>
              </div>
              <div className="flex gap-3 items-start">
                <MdAccessTime className="text-[#A8D5E2] text-lg mt-0.5 flex-shrink-0" />
                <p className="font-body text-sm text-white/60">Lun–Vie: 6:00 a.m. – 6:00 p.m.</p>
              </div>
            </div>

            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block bg-[#5BA3B8] hover:bg-[#4892A8] text-white font-heading font-bold text-sm px-5 py-2.5 rounded-full transition-all"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-5">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Escuela Y Guardería Jehová Nissi. Todos los derechos reservados.</p>
          <p>
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A8D5E2] hover:text-white transition-colors"
            >
              Axiom Software &amp; AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
