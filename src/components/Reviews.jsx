import { motion } from 'framer-motion'
import { MdStar, MdFormatQuote } from 'react-icons/md'
import siteConfig from '../siteConfig'

export default function Reviews() {
  return (
    <section id="resenas" className="py-20 bg-[#F0F5F8]">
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
            Lo que dicen de nosotros
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading font-extrabold text-[#2E2E2E]"
            style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}
          >
            Familias que confían en nosotros
          </motion.h2>

          {/* Google 5-star badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="inline-flex items-center gap-3 bg-white rounded-2xl shadow-sm px-6 py-3 mt-6 border border-[#A8D5E2]/30"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
              alt="Google"
              className="h-5"
            />
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <MdStar key={i} className="text-[#FBBC04] text-xl" />
              ))}
            </div>
            <span className="font-heading font-bold text-[#2E2E2E]">5.0</span>
            <span className="font-body text-[#2E2E2E]/60 text-sm">en Google</span>
          </motion.div>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-[#A8D5E2]/20 flex flex-col"
            >
              <MdFormatQuote className="text-[#A8D5E2] text-4xl mb-3" />
              <p className="font-body text-[#2E2E2E]/75 text-sm leading-relaxed flex-1">
                "{r.text}"
              </p>
              <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#A8D5E2]/30 flex items-center justify-center font-heading font-bold text-[#5BA3B8] text-sm">
                    {r.name.charAt(0)}
                  </div>
                  <p className="font-heading font-bold text-[#2E2E2E] text-sm">{r.name}</p>
                </div>
                <div className="flex">
                  {[...Array(r.stars)].map((_, j) => (
                    <MdStar key={j} className="text-[#FBBC04] text-base" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
