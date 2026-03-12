import { motion } from 'framer-motion'
import { MdStar, MdVerified } from 'react-icons/md'
import siteConfig from '../siteConfig'

export default function TrustBar() {
  return (
    <section className="bg-[#5BA3B8] py-10">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {siteConfig.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <p className="font-heading font-extrabold text-3xl md:text-4xl text-white mb-1">
                {stat.value}
              </p>
              <p className="font-body text-white/80 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Google badge row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 flex justify-center"
        >
          <div className="flex items-center gap-3 bg-white/15 backdrop-blur-sm rounded-2xl px-6 py-3 border border-white/25">
            <MdVerified className="text-[#F9E784] text-2xl flex-shrink-0" />
            <div>
              <p className="font-body text-white font-semibold text-sm">
                {siteConfig.googleBadge}
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                {[...Array(5)].map((_, i) => (
                  <MdStar key={i} className="text-[#F9E784] text-base" />
                ))}
                <span className="font-body text-white/80 text-xs ml-1">{siteConfig.reviewCount}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
