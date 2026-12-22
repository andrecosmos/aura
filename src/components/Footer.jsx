import React from 'react';
import { Clock, MapPin, Phone } from 'lucide-react';
import styles from './Footer.module.css';
import logoAura from '../assets/logoAura.png';

export default function Footer() {
  return (
    <footer id="contato" className={styles.footer}>
      <div className={styles.container}>
        <div>
          <img src={logoAura} alt="Aura Beleza & Estética" className={styles.logo} />
          <p className={styles.tagline}>
            Um espaço dedicado ao seu equilíbrio, beleza natural e bem-estar com atendimento individualizado.
          </p>
        </div>

        <div>
          <h4 className={styles.heading}>Atendimento</h4>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <Clock size={18} className={styles.icon} />
              <span>
                Segunda a Sexta: 09h às 20h<br />
              </span>
            </li>
            <li className={styles.listItem}>
              <Phone size={18} className={styles.icon} />
              <span>(11) 99999-9999</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className={styles.heading}>Localização</h4>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <MapPin size={18} className={styles.icon} />
              <span>
                Rua José Manuel da Fonseca Júnior, 110 - Ap 204 Torre 1<br />
                Vila Matilde, São Paulo - SP
              </span>
            </li>
          </ul>
          
        </div>
      </div>

      <div className={styles.bottomBar}>
        © {new Date().getFullYear()} Aura Beleza & Estética. Todos os direitos reservados.
      </div>
    </footer>
  );
}
