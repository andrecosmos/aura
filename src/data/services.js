import est33 from '../assets/est33.png';
import est2 from '../assets/est2.png';
import est44 from '../assets/est44.png';

export const SERVICES = [
  {
    slug: 'massagem-relaxante',
    title: 'Massagem Relaxante',
    subtitle: 'A pausa que seu corpo pede.',
    shortDescription:
      'Esqueça a pressa lá fora. Com manobras profundas, aromaterapia personalizada e toque acolhedor, dissolvemos os pontos de tensão acumulados e devolvemos a leveza para a sua rotina.',
    longDescription:
      'Uma sessão personalizada para promover relaxamento, aliviar pontos de tensão e proporcionar uma pausa acolhedora na rotina.',
    duration: '60 min',
    price: 'R$ 120,00',
    image: est44,
    section: 'massagem',
  },
  {
    slug: 'limpeza-de-pele',
    title: 'Limpeza de Pele Profunda',
    subtitle: 'Pele leve, purificada e respirando novamente.',
    shortDescription:
      'Remoção gentil de impurezas combinada com hidratação calmante, sem agressões e respeitando a sensibilidade do seu rosto.',
    longDescription:
      'Um protocolo facial voltado à limpeza cuidadosa da pele e à hidratação calmante, respeitando as características e a sensibilidade de cada rosto.',
    duration: '60 min',
    price: 'R$ 100,00',
    image: est2,
    section: 'faciais',
  },
  {
    slug: 'peeling',
    title: 'Peeling Renovador',
    subtitle: 'Textura uniforme, viço e luminosidade natural.',
    shortDescription:
      'Renovação celular sob medida para suavizar manchas, linhas finas e devolver o brilho saudável da pele bem cuidada.',
    longDescription:
      'Um protocolo renovador pensado para estimular uma pele com textura mais uniforme, viço e luminosidade natural, com orientação individualizada.',
    duration: '45 min',
    price: 'R$ 180,00',
    image: est33,
    section: 'faciais',
  },
];

export const getServiceBySlug = (slug) =>
  SERVICES.find((service) => service.slug === slug);
