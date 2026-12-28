import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, MapPin, Calendar } from 'lucide-react';
import styles from './Navbar.module.css';
import logoAura from '../assets/logoAura.png';

const NAV_ITEMS = [
  { id: 'massagem', label: 'Massagem', desktopLabel: 'Massagem Relaxante', icon: Heart },
  { id: 'faciais', label: 'Faciais', desktopLabel: 'Cuidados Faciais', icon: Sparkles },
  { id: 'corporais', label: 'Corporais', desktopLabel: 'Tratamentos Corporais', icon: Calendar },
  { id: 'contato', label: 'Clínica', desktopLabel: 'A Clínica', icon: MapPin },
];

const handleNavClick = (e, sectionId) => {
  e.preventDefault();
  setActiveSection(sectionId);
  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  }
};

export default function Navbar({ onBook }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      // Limpa o destaque se voltar para o topo (Hero)
      if (window.scrollY < 300) {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Observa qual seção está no centro da tela
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px' }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* TOPO */}
      <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
        <a href="#inicio" className={styles.logoLink}>
          <img src={logoAura} alt="Aura Beleza & Estética" className={styles.logo} />
        </a>

        <nav className={styles.desktopNav}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`${styles.navLink} ${activeSection === item.id ? styles.desktopActive : ''}`}
            >
              {item.desktopLabel}
            </a>
          ))}
        </nav>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => onBook()}
          className={styles.desktopBtn}
        >
          <Calendar size={16} />
          Agendar Horário
        </motion.button>
      </header>
{/* Na Barra App (Mobile) */}
      <nav className={styles.appBottomBar} aria-label="Navegação rápida">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

           return (
            <motion.a
              key={item.id}
              href={`#${item.id}`}
              whileTap={{ scale: 0.9 }}
              className={`${styles.appTabItem} ${isActive ? styles.activeTab : ''}`}
            >
              {/* Indicador deslizante */}
              {isActive && (
                    <motion.span
                      layoutId="activeTabPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className={styles.activeIndicator}
                    />
                  )}
                  <Icon size={20} strokeWidth={isActive ? 2.2 : 1.7} />
                  <span>{item.label}</span>
                </motion.a>
              );
            })}

       <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={() => onBook()}
          className={styles.appTabBook}
        >
          <Calendar size={20} strokeWidth={2} />
          <span>Agendar</span>
        </motion.button>
      </nav>
    </>
  );
}
