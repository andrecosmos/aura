import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, MessageCircle } from 'lucide-react';
import styles from './FloatingActions.module.css';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const WHATSAPP_URL = buildWhatsAppUrl(
  'Olá! Vim pela página da Aura Beleza & Estética e gostaria de tirar uma dúvida sobre os procedimentos.',
);

export default function FloatingActions() {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 450);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={styles.floatingStack}>
      {/* Botão Voltar ao Topo (aparece após rolar a página) */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 10 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.92 }}
            onClick={scrollToTop}
            className={styles.scrollTopBtn}
            aria-label="Voltar ao topo"
            title="Voltar ao topo"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Botão Flutuante WhatsApp */}
      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.94 }}
        className={styles.whatsappBtn}
        aria-label="Falar pelo WhatsApp"
        title="Tirar dúvidas no WhatsApp"
        aria-disabled={!WHATSAPP_URL}
        onClick={(event) => {
          if (!WHATSAPP_URL) event.preventDefault();
        }}
      >
        <MessageCircle size={26} fill="currentColor" />
      </motion.a>
    </div>
  );
}
