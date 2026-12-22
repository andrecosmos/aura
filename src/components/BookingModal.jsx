import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, ExternalLink } from 'lucide-react';
import styles from './BookingModal.module.css';

export default function BookingModal({ isOpen, onClose, bookingUrl }) {
  // Trava a rolagem da página de fundo enquanto o modal estiver aberto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className={styles.backdrop}
        >
          <motion.div
            initial={{ y: '100%', opacity: 0.8 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.8 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className={styles.modalBox}
          >
            {/* Cabeçalho do Modal */}
            <div className={styles.modalHeader}>
              <div className={styles.headerTitle}>
                <Calendar size={18} className={styles.headerIcon} />
                <span>Agendamento Online • Aura</span>
              </div>

              <div className={styles.headerActions}>
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.externalLink}
                  title="Abrir em nova aba"
                >
                  <span>Tela cheia</span>
                  <ExternalLink size={13} />
                </a>

                <button
                  onClick={onClose}
                  className={styles.closeBtn}
                  aria-label="Fechar janela de agendamento"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Página inicial do seu sistema de agendamento */}
            <div className={styles.iframeWrapper}>
              <iframe
                src={bookingUrl}
                title="Sistema de Agendamento Aura Beleza & Estética"
                className={styles.iframe}
                allow="payment; geolocation"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
