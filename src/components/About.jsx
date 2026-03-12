import { motion } from 'framer-motion'
import { MdFavorite, MdAutoAwesome, MdShield } from 'react-icons/md'

const ABOUT_IMG =
  'https://images.unsplash.com/photo-1571210862729-78a52d3779a2?auto=format&fit=crop&w=900&q=80'

const pillars = [
  { icon: MdFavorite, title: 'Amor y Cuidado', desc: 'Cada niño es tratado con el mismo cariño que recibiría en casa.' },
  { icon: MdShield, title: 'Seguridad', desc: 'Un ambiente seguro, vigilado y lleno de confianza para usted y su familia.' },
  { icon: MdAutoAwesome, title: 'Fe y Valores', desc: 'Formamos niños íntegros con la guía de principios cristianos y amor al prójimo.' },
]

export default function About() {
  return (
    <section id="nosotros" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
              <img
                src={ABOUT_IMG}
                alt="Niños felices en Jehová Nissi"
                className="w-full h-[420px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#5BA3B8]/40 to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-4 bg-[#F9E784] rounded-2xl shadow-xl px-5 py-4 text-center">
              <p className="font-heading font-extrabold text-2xl text-[#2E2E2E]">5.0★</p>
              <p className="font-body text-xs text-[#2E2E2E]/70 mt-0.5">Google Rating</p>
            </div>

            {/* Decorative circle */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-[#A8D5E2]/40 rounded-full -z-10" />
          </motion.div>

          {/* Text side */}
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="inline-block font-body text-[#5BA3B8] font-semibold text-sm tracking-widest uppercase mb-3"
            >
              ¿Quiénes somos?
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-heading font-extrabold text-[#2E2E2E] mb-4"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}
            >
              Un hogar lejos del hogar<br />
              <span className="text-[#5BA3B8]">para sus pequeños</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="font-body text-[#2E2E2E]/70 text-base leading-relaxed mb-4"
            >
              En <strong className="text-[#2E2E2E]">Escuela Y Guardería Jehová Nissi</strong> cuidamos a sus hijos como si fueran
              propios. Ubicados en Pedregal, Balmoral, somos un espacio pensado para los padres
              trabajadores que buscan un lugar de confianza, amor y aprendizaje para sus niños.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-body text-[#2E2E2E]/70 text-base leading-relaxed mb-8"
            >
              Nuestro nombre, <em>"Jehová Nissi"</em> — "El Señor es mi bandera" — refleja nuestra
              misión: guiar a cada niño con fe, amor y valores que los acompañarán toda la vida.
            </motion.p>

            {/* Pillars */}
            <div className="space-y-4">
              {pillars.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.25 + i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#A8D5E2]/30 flex items-center justify-center flex-shrink-0">
                    <p.icon className="text-[#5BA3B8] text-xl" />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-[#2E2E2E] text-sm">{p.title}</p>
                    <p className="font-body text-[#2E2E2E]/65 text-sm">{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
