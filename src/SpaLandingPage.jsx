import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Clock, Heart, Calendar, ArrowRight, CheckCircle2, MapPin, Phone} from 'lucide-react';
import styles from './SpaLandingPage.module.css';
import est33 from './assets/est33.png';
import est2 from './assets/est2.png';
import est44 from './assets/est44.png';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import TestimonialsStories from './components/TestimonialsStories';
import BookingModal from './components/BookingModal';
import herospa from './assets/herospa.mp4';
import heroposter from './assets/heroposter.jpg';
import FloatingActions from './components/FloatingActions';

// Link base do seu sistema próprio de agendamento
const BOOKING_URL = "https://jareserva-app-lime.vercel.app/aura";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } 
  }
};

export default function SpaLandingPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  // Função única e limpa para todos os botões da página
 const handleBooking = () => {
  // Se for tela de celular (< 768px), abre direto em tela cheia para melhor experiência
  if (window.innerWidth < 768) {
    window.open(BOOKING_URL, '_blank', 'noopener,noreferrer');
  } else {
    setIsBookingOpen(true);
  }
};




  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [300, 1000], [-40, 40]);

  // Detecta a rolagem para ativar o fundo claro no cabeçalho
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

 
   

  return (
    <div className={styles.pageWrapper}>

      <Navbar onBook={handleBooking} />
      
      
      {/* 1. HERO SECTION */}
      <section className={styles.heroSection}>
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={heroposter}
          className={styles.heroVideo}
        >
          <source src={herospa} type="video/mp4" />
        </video>
        
        <div className={styles.heroOverlay} />

        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className={styles.heroContent}
        >
          <span className={styles.eyebrow}>
            Aura Beleza & Estética | Seu Momento
          </span>
          <h1 className={styles.heroTitle}>
            Um refúgio particular para desacelerar o corpo e renovar a sua pele.
          </h1>
          <p className={styles.heroSubtitle}>
            Protocolos exclusivos e atendimento individualizado em um ambiente pensado para o seu bem-estar absoluto.
          </p>
          
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleBooking()}
            className={styles.primaryBtn}
          >
            <Calendar size={20} />
            Reservar meu momento agora
          </motion.button>
        </motion.div>
      </section>

      {/* 2. CARRO-CHEFE: MASSAGEM RELAXANTE */}
      <section id="massagem" className={styles.featuredSection}>
        <div className={styles.featuredGrid}>
          <div className={styles.parallaxWrapper}>
            <motion.img
              style={{ y: yParallax }}
              src={est44}
              alt="Massagem Relaxante em ambiente de spa"
              className={styles.parallaxImage}
            />
            <div className={styles.badge}>
              ★ Experiência Mais Procurada
            </div>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className={styles.featuredText}
          >
            <h2 className={styles.sectionTitle}>
              Massagem Relaxante : 
              <br />  
              A pausa que seu corpo pede.
            </h2>
            <p className={styles.bodyText}>
              Esqueça a pressa lá fora. Com manobras profundas, aromaterapia personalizada e toque acolhedor, dissolvemos os pontos de tensão acumulados e devolvemos a leveza para a sua rotina.
            </p>

            <ul className={styles.benefitsList}>
              {[
                "Sessão 100% personalizada conforme seus pontos de tensão",
                "Óleos essenciais e música ambiente escolhidos para você",
                "Sem espera: horário reservado exclusivamente para o seu atendimento"
              ].map((item, idx) => (
                <li key={idx} className={styles.benefitItem}>
                  <CheckCircle2 size={20} className={styles.checkIcon} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div>
              <motion.button
                whileHover={{ x: 4 }}
                onClick={() => handleBooking('massagem-relaxante')}
                className={styles.secondaryBtn}
              >
                Agendar minha Massagem Relaxante
                <ArrowRight size={18} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. VITRINE FACIAL: LIMPEZA DE PELE E PEELING */}
      <section id="faciais" className={styles.facialSection}>
        <div className={styles.facialContainer}>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className={styles.sectionHeader}
          >
            <span className={styles.sectionEyebrow}>Cuidados Faciais</span>
            <h2 className={styles.sectionTitle}>
              Protocolos que respeitam a história da sua pele
            </h2>
          </motion.div>

          <div className={styles.cardsGrid}>
            <ServiceCard
              title="Limpeza de Pele Profunda"
              subtitle="Pele leve, purificada e respirando novamente."
              description="Remoção gentil de impurezas combinada com hidratação calmante, sem agressões e respeitando a sensibilidade do seu rosto."
              duration="60 min"
              image={est2}
              onBook={() => handleBooking('limpeza-de-pele')}
            />

            <ServiceCard
              title="Peeling Renovador"
              subtitle="Textura uniforme, viço e luminosidade natural."
              description="Renovação celular sob medida para suavizar manchas, linhas finas e devolver o brilho saudável da pele bem cuidada."
              duration="45 min"
              image={est33}
              onBook={() => handleBooking('peeling')}
            />
          </div>
        </div>
      </section>

      <TestimonialsStories onBook={handleBooking} />

      {/* 4. CHAMADA FINAL */}
      <section className={styles.ctaSection}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <Heart size={32} strokeWidth={1.5} className={styles.heartIcon} />
          <h2 className={styles.sectionTitle}>
            Pronta para tirar uma hora só para você?
          </h2>
          <p className={styles.ctaSubtitle}>
            Escolha o melhor dia e horário diretamente na nossa agenda online.
          </p>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleBooking()}
            className={styles.primaryBtn}
          >
            Escolher meu horário no sistema
          </motion.button>
          <p className={styles.ctaNote}>
            Agendamento rápido e online • Atendimento com hora marcada
          </p>
        </motion.div>
      </section>

      


      <Footer />

      <FloatingActions />

       {/* Modal de Agendamento */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        bookingUrl={BOOKING_URL}
      />
    </div>

   
  );
}

function ServiceCard({ title, subtitle, description, duration, image, onBook }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      whileHover={{ y: -6 }}
      className={styles.serviceCard}
    >
      <div className={styles.cardImageWrapper}>
        <img src={image} alt={title} className={styles.cardImage} />
        <span className={styles.durationTag}>
          <Clock size={14} /> {duration}
        </span>
      </div>

      <div className={styles.cardBody}>
        <div>
          <h3 className={styles.cardTitle}>{title}</h3>
          <p className={styles.cardSubtitle}>{subtitle}</p>
          <p className={styles.cardDescription}>{description}</p>
        </div>

        <button onClick={onBook} className={styles.cardBtn}>
          Agendar {title}
          <ArrowRight size={16} />
        </button>
      </div>
    </motion.div>
  );
}



     