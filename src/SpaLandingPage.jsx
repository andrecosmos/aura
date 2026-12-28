import { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Clock, Heart, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';
import styles from './SpaLandingPage.module.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import TestimonialsStories from './components/TestimonialsStories';
import BookingModal from './components/BookingModal';
import herospa from './assets/herospa.mp4';
import heroposter from './assets/heroposter.jpg';
import FloatingActions from './components/FloatingActions';
import { getServiceBySlug, SERVICES } from './data/services';
import ServiceDetailsModal from './components/ServiceDetailsModal';
import WhatsAppLink from './components/WhatsAppLink';

// Link base do seu sistema próprio de agendamento
const BOOKING_URL = "https://jareserva-app-lime.vercel.app/aura";

const buildBookingUrl = (serviceSlug) => {
  if (!serviceSlug) return BOOKING_URL;

  const url = new URL(BOOKING_URL);
  url.searchParams.set('service', serviceSlug);
  return url.toString();
};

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
  const [selectedService, setSelectedService] = useState(null);
  const [bookingUrl, setBookingUrl] = useState(BOOKING_URL);
  const massageService = getServiceBySlug('massagem-relaxante');
  const facialServices = SERVICES.filter((service) => service.section === 'faciais');
  const corporalServices = SERVICES.filter((service) => service.section === 'corporais');

  // Função única e limpa para todos os botões da página
 const handleBooking = (serviceSlug) => {
  const serviceBookingUrl = buildBookingUrl(serviceSlug);
  setBookingUrl(serviceBookingUrl);

  // Se for tela de celular (< 768px), abre direto em tela cheia para melhor experiência
  if (window.innerWidth < 768) {
    window.open(serviceBookingUrl, '_blank', 'noopener,noreferrer');
  } else {
    setIsBookingOpen(true);
  }
};

 const handleDetailBooking = () => {
  const serviceSlug = selectedService?.slug;
  setSelectedService(null);
  handleBooking(serviceSlug);
 };
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [300, 1000], [-40, 40]);

 
   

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
              src={massageService.image}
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
              {massageService.shortDescription}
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

            <div className={styles.featuredActions}>
              <span className={styles.featuredPrice}>{massageService.price}</span>
              <div className={styles.featuredButtons}>
                <button
                  type="button"
                  onClick={() => setSelectedService(massageService)}
                  className={styles.detailsBtn}
                >
                  Ver detalhes
                </button>
                <WhatsAppLink serviceName={massageService.title} compact />
                <motion.button
                  whileHover={{ x: 4 }}
                  onClick={() => handleBooking('massagem-relaxante')}
                  className={styles.secondaryBtn}
                >
                  Agendar minha Massagem Relaxante
                  <ArrowRight size={18} />
                </motion.button>
              </div>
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
            {facialServices.map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.title}
                subtitle={service.subtitle}
                description={service.shortDescription}
                duration={service.duration}
                price={service.price}
                image={service.image}
                onBook={() => handleBooking(service.slug)}
                onDetails={() => setSelectedService(service)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. TRATAMENTOS CORPORAIS: RADIOFREQUÊNCIA */}
      <section id="corporais" className={styles.facialSection}>
        <div className={styles.facialContainer}>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className={styles.sectionHeader}
          >
            <span className={styles.sectionEyebrow}>Tratamentos Corporais</span>
            <h2 className={styles.sectionTitle}>
              A tecnologia a serviço do seu bem estar.
            </h2>
          </motion.div>

          <div className={styles.cardsGrid}>
            {corporalServices.map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.title}
                subtitle={service.subtitle}
                description={service.shortDescription}
                duration={service.duration}
                price={service.price}
                image={service.image}
                onBook={() => handleBooking(service.slug)}
                onDetails={() => setSelectedService(service)}
              />
            ))}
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
        bookingUrl={bookingUrl}
      />
      <ServiceDetailsModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBook={handleDetailBooking}
      />
    </div>

   
  );
}

function ServiceCard({ title, subtitle, description, duration, price, image, onBook, onDetails }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      whileHover={{ y: -6 }}
      className={styles.serviceCard}
    >
      <div
        className={styles.cardImageWrapper}
        style={{ '--card-image': `url("${image}")` }}
      >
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
          <div className={styles.cardPriceRow}>
            <span>{duration}</span>
            <strong className={styles.cardPrice}>{price}</strong>
          </div>
        </div>

        <div className={styles.cardActions}>
          <button type="button" onClick={onDetails} className={styles.cardDetailsBtn}>
            Ver detalhes
          </button>
          <WhatsAppLink serviceName={title} compact />
          <button type="button" onClick={onBook} className={styles.cardBtn}>
            Agendar {title}
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}



     