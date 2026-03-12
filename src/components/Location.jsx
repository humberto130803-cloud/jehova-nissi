import { motion } from 'framer-motion'
import { MdLocationOn, MdPhone, MdAccessTime, MdOpenInNew } from 'react-icons/md'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section id="ubicacion" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-block font-body text-[#5BA3B8] font-semibold text-sm tracking-widest uppercase mb-3"
          >
            Dónde estamos
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading font-extrabold text-[#2E2E2E]"
            style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}
          >
            Visítenos
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Address */}
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-[#A8D5E2]/25 rounded-xl flex items-center justify-center flex-shrink-0">
                <MdLocationOn className="text-[#5BA3B8] text-2xl" />
              </div>
              <div>
                <p className="font-heading font-bold text-[#2E2E2E] mb-1">Dirección</p>
                <p className="font-body text-[#2E2E2E]/70 text-sm leading-relaxed">
                  {siteConfig.address}
                </p>
                <a
                  href={siteConfig.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-body text-[#5BA3B8] text-sm font-medium mt-2 hover:underline"
                >
                  Ver en Google Maps <MdOpenInNew className="text-base" />
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-[#F9E784]/30 rounded-xl flex items-center justify-center flex-shrink-0">
                <MdPhone className="text-[#C8A800] text-2xl" />
              </div>
              <div>
                <p className="font-heading font-bold text-[#2E2E2E] mb-1">Teléfono</p>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="font-body text-[#2E2E2E]/70 text-sm hover:text-[#5BA3B8] transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-[#B5C9A8]/25 rounded-xl flex items-center justify-center flex-shrink-0">
                <MdAccessTime className="text-[#7FA872] text-2xl" />
              </div>
              <div>
                <p className="font-heading font-bold text-[#2E2E2E] mb-1">Horario</p>
                <p className="font-body text-[#2E2E2E]/70 text-sm">Lunes a Viernes: 6:00 a.m. – 6:00 p.m.</p>
                <p className="font-body text-[#2E2E2E]/70 text-sm">Sábado: Consultar disponibilidad</p>
              </div>
            </div>

            {/* CTA */}
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#5BA3B8] hover:bg-[#4892A8] text-white font-heading font-bold px-6 py-3 rounded-full transition-all hover:scale-105 shadow-md"
            >
              ¿Cómo llegar? Escríbanos
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-2xl overflow-hidden shadow-xl border border-[#A8D5E2]/30 h-[380px]"
          >
            <iframe
              title="Ubicación Jehová Nissi"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15763.31!2d-79.525!3d8.985!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8b7c0af4091%3A0x0!2zUGVkcmVnYWwsIFBhbmFtw6E!5e0!3m2!1ses!2spa!4v1710000000000!5m2!1ses!2spa"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
