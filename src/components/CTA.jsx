import { motion } from 'framer-motion'
import { MdWhatsapp } from 'react-icons/md'
import siteConfig from '../siteConfig'

const CTA_IMG =
  'https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?auto=format&fit=crop&w=1920&q=80'

export default function CTA() {
  return (
    <section
      className="relative py-24 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${CTA_IMG}')` }}
      />
      <div className="absolute inset-0 bg-[#5BA3B8]/85" />

      {/* Decorative shapes */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#F9E784]/10 rounded-full translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-heading font-extrabold text-white mb-4"
          style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
        >
          ¿Listo para que su hijo<br />
          <span className="text-[#F9E784]">comience esta aventura?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-body text-white/85 text-lg mb-10 max-w-xl mx-auto"
        >
          Escríbanos hoy y le atendemos con gusto. Juntos le daremos a su hijo el mejor comienzo.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#F9E784] hover:bg-[#E8C832] text-[#2E2E2E] font-heading font-bold text-base px-8 py-4 rounded-full shadow-xl transition-all hover:scale-105"
          >
            <MdWhatsapp className="text-2xl text-green-700" />
            Escríbenos por WhatsApp
          </a>
          <a
            href={`tel:${siteConfig.phone}`}
            className="inline-flex items-center justify-center gap-2 bg-white/20 hover:bg-white/30 text-white font-heading font-semibold text-base px-8 py-4 rounded-full border border-white/30 transition-all backdrop-blur-sm"
          >
            Llamar: {siteConfig.phone}
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="font-body text-white/60 text-sm mt-8"
        >
          📍 {siteConfig.address}
        </motion.p>
      </div>
    </section>
  )
}
