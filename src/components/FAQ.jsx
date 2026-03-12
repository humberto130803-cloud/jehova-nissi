import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MdExpandMore } from 'react-icons/md'
import siteConfig from '../siteConfig'

function FAQItem({ q, a, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="border border-[#A8D5E2]/30 rounded-2xl overflow-hidden bg-white"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left"
      >
        <span className="font-heading font-semibold text-[#2E2E2E] text-base pr-4">{q}</span>
        <MdExpandMore
          className={`text-[#5BA3B8] text-2xl flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="font-body text-[#2E2E2E]/70 text-sm px-6 pb-5 leading-relaxed border-t border-[#A8D5E2]/20 pt-4">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="py-20 bg-[#F0F5F8]">
      <div className="max-w-2xl mx-auto px-4">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-block font-body text-[#5BA3B8] font-semibold text-sm tracking-widest uppercase mb-3"
          >
            Sus preguntas
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading font-extrabold text-[#2E2E2E]"
            style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}
          >
            Preguntas frecuentes
          </motion.h2>
        </div>

        <div className="space-y-3">
          {siteConfig.faqs.map((f, i) => (
            <FAQItem key={f.q} q={f.q} a={f.a} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <p className="font-body text-[#2E2E2E]/60 text-sm mb-4">
            ¿Tiene otra pregunta? Estamos para ayudarle.
          </p>
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#5BA3B8] hover:bg-[#4892A8] text-white font-heading font-bold px-8 py-3 rounded-full transition-all hover:scale-105"
          >
            Escribir al WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
