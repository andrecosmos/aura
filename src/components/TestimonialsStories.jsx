import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './TestimonialsStories.module.css';

import juliana from '../assets/juliana.avif';
import fernanda from '../assets/fernanda.jpg';
import mariana from '../assets/mariana.jpg';
import camila from '../assets/camila.jpg';

const STORIES_DATA = [
  {
    id: 1,
    name: 'Mariana S.',
    role: 'Cliente desde 2024',
    procedure: 'Massagem Relaxante',
    serviceSlug: 'massagem-relaxante',
    avatar: mariana,
    quote: '“Entrei com os ombros travados de cansaço e saí flutuando. O ambiente é silencioso, cheiroso e o atendimento realmente não tem pressa. É o meu momento sagrado da semana.”',
  },
  {
    id: 2,
    name: 'Camila R.',
    role: 'Cliente recorrente',
    procedure: 'Limpeza de Pele Profunda',
    serviceSlug: 'limpeza-de-pele',
    avatar: camila,
    quote: '“Sempre tive medo de limpeza de pele por ter rosto sensível, mas na Aura foi super delicado. Saí sem nenhuma vermelhidão e com a pele respirando.”',
  },
  {
    id: 3,
    name: 'Fernanda L.',
    role: 'Cliente Aura',
    procedure: 'Peeling Renovador',
    serviceSlug: 'peeling',
    avatar: fernanda,
    quote: '“Fiz o protocolo de peeling e o viço da minha pele mudou completamente. O cuidado em explicar cada etapa passa uma segurança absurda.”',
  },
  {
    id: 4,
    name: 'Juliana M.',
    role: 'Cliente Aura',
    procedure: 'Massagem Relaxante',
    serviceSlug: 'massagem-relaxante',
    avatar: juliana,
    quote: '“Desde o chá na recepção até a maca aquecida, tudo faz você se sentir única. Melhor experiência de spa que já tive.”',
  },
];

const STORY_DURATION = 6000; // 6 segundos por story

export default function TestimonialsStories({ onBook }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Avança automaticamente como nos Stories, pausando se o usuário tocar/passar o mouse
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STORIES_DATA.length);
    }, STORY_DURATION);

    return () => clearInterval(timer);
  }, [activeIndex, isPaused]);

  const current = STORIES_DATA[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? STORIES_DATA.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % STORIES_DATA.length);
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Experiências Reais</span>
          <h2 className={styles.title}>Quem já viveu o momento Aura</h2>
        </div>

        {/* Avatares clicáveis (Estilo Stories) */}
        <div className={styles.storiesBar}>
          {STORIES_DATA.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <motion.button
                key={item.id}
                whileTap={{ scale: 0.92 }}
                onClick={() => setActiveIndex(index)}
                className={styles.storyTrigger}
              >
                <div className={`${styles.avatarRing} ${isActive ? styles.avatarRingActive : ''}`}>
                  <img src={item.avatar} alt={item.name} className={styles.avatar} />
                </div>
                <span className={`${styles.storyName} ${isActive ? styles.storyNameActive : ''}`}>
                  {item.name}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Card Interativo */}
        <div
          className={styles.storyCard}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {/* Barrinhas de Progresso */}
          <div
            className={styles.progressRow}
            style={{ gridTemplateColumns: `repeat(${STORIES_DATA.length}, 1fr)` }}
          >
            {STORIES_DATA.map((item, idx) => (
              <div key={item.id} className={styles.progressTrack}>
                {idx < activeIndex && (
                  <div className={styles.progressFill} style={{ width: '100%' }} />
                )}
                {idx === activeIndex && (
                  <motion.div
                    key={`${activeIndex}-${isPaused}`}
                    initial={{ width: '0%' }}
                    animate={{ width: isPaused ? '50%' : '100%' }}
                    transition={{ duration: isPaused ? 0 : STORY_DURATION / 1000, ease: 'linear' }}
                    className={styles.progressFill}
                  />
                )}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <div className={styles.cardTop}>
                <div className={styles.stars}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <span className={styles.procedureBadge}>{current.procedure}</span>
              </div>

              <p className={styles.quote}>{current.quote}</p>

              <div className={styles.cardFooter}>
                <div className={styles.clientInfo}>
                  <strong>{current.name}</strong>
                  <span>{current.role}</span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onBook(current.serviceSlug)}
                  className={styles.bookSameBtn}
                >
                  <Sparkles size={14} />
                  Quero este protocolo
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Setas de navegação manual */}
        <div className={styles.navControls}>
          <button onClick={handlePrev} className={styles.arrowBtn} aria-label="Depoimento anterior">
            <ChevronLeft size={18} />
          </button>
          <button onClick={handleNext} className={styles.arrowBtn} aria-label="Próximo depoimento">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
