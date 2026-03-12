import { motion } from 'framer-motion'
import { MdStar } from 'react-icons/md'
import siteConfig from '../siteConfig'

const HERO_IMG =
  'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1920&q=80'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${HERO_IMG}')` }}
      />
      {/* Gradient overlay — warm sky blue tinted */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#A8D5E2]/80 via-[#5BA3B8]/60 to-[#2E2E2E]/70" />

      {/* Decorative clouds */}
      <div className="absolute top-24 left-10 w-32 h-16 bg-white/20 rounded-full blur-xl pointer-events-none" />
      <div className="absolute top-16 right-20 w-48 h-20 bg-white/15 rounded-full blur-2xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto pt-20 pb-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white text-sm font-semibold px-4 py-2 rounded-full mb-6 border border-white/30"
        >
          <span className="flex">
            {[...Array(5)].map((_, i) => (
              <MdStar key={i} className="text-[#F9E784] text-base" />
            ))}
          </span>
          <span>Calificación perfecta en Google</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading font-extrabold text-white leading-tight mb-4"
          style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)' }}
        >
          Escuela Y Guardería<br />
          <span className="text-[#F9E784]">Jehová Nissi</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-body text-white/90 text-lg md:text-xl mb-8 max-w-xl mx-auto"
        >
          {siteConfig.tagline}
        </motion.p>

        {/* Address */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-body text-white/75 text-sm mb-10"
        >
          📍 {siteConfig.addressShort} &nbsp;·&nbsp; ⏰ Lun–Vie 6:00 a.m. – 6:00 p.m.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#F9E784] hover:bg-[#E8C832] text-[#2E2E2E] font-heading font-bold text-base px-8 py-4 rounded-full shadow-lg transition-all hover:scale-105"
          >
            Escríbenos por WhatsApp
          </a>
          <a
            href="#servicios"
            className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-heading font-semibold text-base px-8 py-4 rounded-full border border-white/40 transition-all"
          >
            Conocer más
          </a>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-1.5 bg-white/70 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  )
}
