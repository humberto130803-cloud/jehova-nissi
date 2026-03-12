import { motion } from 'framer-motion'
import {
  MdChildCare,
  MdMenuBook,
  MdAccessTime,
  MdFavorite,
  MdRestaurant,
  MdSportsHandball,
} from 'react-icons/md'
import siteConfig from '../siteConfig'

const iconMap = {
  MdChildCare,
  MdMenuBook,
  MdAccessTime,
  MdFavorite,
  MdRestaurant,
  MdSportsHandball,
}

const colors = [
  { bg: 'bg-[#A8D5E2]/20', icon: 'text-[#5BA3B8]', border: 'border-[#A8D5E2]/40' },
  { bg: 'bg-[#F9E784]/20', icon: 'text-[#C8A800]', border: 'border-[#F9E784]/40' },
  { bg: 'bg-[#B5C9A8]/20', icon: 'text-[#7FA872]', border: 'border-[#B5C9A8]/40' },
  { bg: 'bg-[#F9E784]/20', icon: 'text-[#C8A800]', border: 'border-[#F9E784]/40' },
  { bg: 'bg-[#B5C9A8]/20', icon: 'text-[#7FA872]', border: 'border-[#B5C9A8]/40' },
  { bg: 'bg-[#A8D5E2]/20', icon: 'text-[#5BA3B8]', border: 'border-[#A8D5E2]/40' },
]

export default function Services() {
  return (
    <section id="servicios" className="py-20 bg-[#F0F5F8]">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-block font-body text-[#5BA3B8] font-semibold text-sm tracking-widest uppercase mb-3"
          >
            Lo que ofrecemos
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading font-extrabold text-[#2E2E2E]"
            style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}
          >
            Nuestros servicios
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="font-body text-[#2E2E2E]/60 text-base mt-3 max-w-xl mx-auto"
          >
            Todo lo que su hijo necesita para crecer feliz, seguro y aprendiendo, en un solo lugar.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((s, i) => {
            const Icon = iconMap[s.icon]
            const c = colors[i % colors.length]
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`bg-white rounded-2xl p-6 border ${c.border} hover:shadow-lg transition-shadow`}
              >
                <div className={`w-12 h-12 ${c.bg} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className={`${c.icon} text-2xl`} />
                </div>
                <h3 className="font-heading font-bold text-[#2E2E2E] text-lg mb-2">{s.title}</h3>
                <p className="font-body text-[#2E2E2E]/65 text-sm leading-relaxed">{s.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#5BA3B8] hover:bg-[#4892A8] text-white font-heading font-bold px-8 py-4 rounded-full shadow-md transition-all hover:scale-105"
          >
            Consultar disponibilidad
          </a>
        </motion.div>
      </div>
    </section>
  )
}
