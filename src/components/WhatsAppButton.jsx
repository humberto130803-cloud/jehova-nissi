import { motion } from 'framer-motion'
import { MdWhatsapp } from 'react-icons/md'
import siteConfig from '../siteConfig'

export default function WhatsAppButton() {
  return (
    <motion.a
      href={siteConfig.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-4 py-3 rounded-full shadow-2xl"
      aria-label="WhatsApp"
    >
      <MdWhatsapp className="text-2xl" />
      <span className="font-heading font-bold text-sm hidden sm:block">WhatsApp</span>
    </motion.a>
  )
}
