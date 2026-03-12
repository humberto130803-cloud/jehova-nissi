import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MdMenu, MdClose, MdPhone } from 'react-icons/md'
import siteConfig from '../siteConfig'

const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#horario', label: 'Horario' },
  { href: '#resenas', label: 'Reseñas' },
  { href: '#ubicacion', label: 'Ubicación' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-white/90 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-2">
          <img src="/logo.jpg" alt="Jehová Nissi" className="h-10 w-10 rounded-full object-cover" />
          <div className="hidden sm:block">
            <p className="font-heading font-bold text-sm text-[#5BA3B8] leading-tight">
              Escuela Y Guardería
            </p>
            <p className="font-heading font-extrabold text-base text-[#2E2E2E] leading-tight">
              Jehová Nissi
            </p>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-body text-sm font-medium text-[#2E2E2E] hover:text-[#5BA3B8] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a
            href={`tel:${siteConfig.phone}`}
            className="hidden sm:flex items-center gap-1 text-sm font-medium text-[#5BA3B8]"
          >
            <MdPhone className="text-lg" />
            {siteConfig.phone}
          </a>
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex bg-[#5BA3B8] hover:bg-[#4892A8] text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors"
          >
            WhatsApp
          </a>
          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 text-[#2E2E2E]"
            aria-label="Menú"
          >
            {menuOpen ? <MdClose className="text-2xl" /> : <MdMenu className="text-2xl" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-t border-gray-100 px-4 py-4"
          >
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="block py-3 font-body font-medium text-[#2E2E2E] hover:text-[#5BA3B8] border-b border-gray-50 transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex justify-center bg-[#5BA3B8] text-white font-semibold py-3 rounded-full"
            >
              Escríbenos por WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
