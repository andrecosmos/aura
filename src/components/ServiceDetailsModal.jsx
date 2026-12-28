import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Clock, X } from 'lucide-react';
import styles from './ServiceDetailsModal.module.css';

export default function ServiceDetailsModal({ service, onClose, onBook }) {
  useEffect(() => {
    if (!service) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className={styles.backdrop}
        >
          <motion.div
            initial={{ y: '100%', opacity: 0.85 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.85 }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            onClick={(event) => event.stopPropagation()}
            className={styles.modalBox}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-details-title"
          >
            <button
              type="button"
              onClick={onClose}
              className={styles.closeBtn}
              aria-label="Fechar detalhes do serviço"
            >
              <X size={20} />
            </button>

            <div className={styles.imagePane}>
              <img src={service.image} alt={service.title} className={styles.serviceImage} />
            </div>

            <div className={styles.contentPane}>
              <span className={styles.eyebrow}>Detalhes do serviço</span>
              <h2 id="service-details-title" className={styles.title}>
                {service.title}
              </h2>
              <p className={styles.subtitle}>{service.subtitle}</p>

              <div className={styles.metaRow}>
                <span className={styles.metaItem}>
                  <Clock size={16} />
                  {service.duration}
                </span>
                <strong className={styles.price}>{service.price}</strong>
              </div>

              <p className={styles.description}>{service.longDescription}</p>

              <motion.button
                type="button"
                whileHover={{ x: 4 }}
                onClick={() => onBook(service.slug)}
                className={styles.bookBtn}
              >
                Agendar {service.title}
                <ArrowRight size={17} />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
