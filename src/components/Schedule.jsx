import { motion } from 'framer-motion'
import { MdAccessTime } from 'react-icons/md'
import siteConfig from '../siteConfig'

export default function Schedule() {
  return (
    <section id="horario" className="py-20 bg-white">
      <div className="max-w-2xl mx-auto px-4">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-block font-body text-[#5BA3B8] font-semibold text-sm tracking-widest uppercase mb-3"
          >
            Cuándo estamos
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading font-extrabold text-[#2E2E2E]"
            style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}
          >
            Horario de atención
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-[#F0F5F8] rounded-3xl overflow-hidden shadow-sm border border-[#A8D5E2]/30"
        >
          {/* Header row */}
          <div className="bg-[#5BA3B8] px-6 py-4 flex items-center gap-3">
            <MdAccessTime className="text-white text-xl" />
            <p className="font-heading font-bold text-white text-lg">Horario semanal</p>
          </div>

          {/* Days */}
          <div className="divide-y divide-[#A8D5E2]/20">
            {siteConfig.hours.map((h, i) => (
              <div
                key={h.day}
                className={`flex justify-between items-center px-6 py-4 ${
                  i % 2 === 0 ? 'bg-white' : 'bg-[#F0F5F8]'
                }`}
              >
                <span className="font-heading font-semibold text-[#2E2E2E]">{h.day}</span>
                <span
                  className={`font-body text-sm font-medium px-3 py-1 rounded-full ${
                    h.time.includes('Consultar')
                      ? 'bg-[#F9E784]/40 text-[#A88700]'
                      : 'bg-[#A8D5E2]/30 text-[#5BA3B8]'
                  }`}
                >
                  {h.time}
                </span>
              </div>
            ))}
          </div>

          {/* Footer note */}
          <div className="px-6 py-4 bg-[#F9E784]/20 border-t border-[#F9E784]/30">
            <p className="font-body text-[#2E2E2E]/65 text-xs text-center">
              ¿Necesita horario especial? Escríbanos por WhatsApp y lo atendemos.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="text-center mt-8"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#5BA3B8] hover:bg-[#4892A8] text-white font-heading font-bold px-8 py-3 rounded-full transition-all hover:scale-105"
          >
            Contáctenos
          </a>
        </motion.div>
      </div>
    </section>
  )
}
