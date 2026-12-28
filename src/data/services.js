import est33 from '../assets/est33.png';
import est77 from '../assets/est77.png';
import est44 from '../assets/est44.png';
import est55 from '../assets/est55.png';
import est66 from '../assets/est66.png';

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
    image: est33,
    section: 'faciais',
  },
  {
    slug: 'Microagulhamento',
    title: 'Microagulhamento Biológico',
    subtitle: 'Microagulhamento Biológico – Renovação e Rejuvenescimento da Pele',
    shortDescription:
      'Tratamento estético que utiliza microespiculas  para estimular o processo natural de renovação celular e favorecer a produção de colágeno e elastina. Associado a ativos específicos, o procedimento auxilia na melhora da textura, uniformidade e qualidade da pele.',
    longDescription:
      'Tratamento estético que utiliza microespiculas  para estimular o processo natural de renovação celular e favorecer a produção de colágeno e elastina. Associado a ativos específicos, o procedimento auxilia na melhora da textura, uniformidade e qualidade da pele.',
    duration: '45 min',
    price: 'R$ 130,00',
    image: est77,
    section: 'faciais',
  },
  {
    slug: 'Ultracavitação',
    title: 'Ultracavitação',
    subtitle: 'Redução de Medidas e Modelagem Corporal.',
    shortDescription:
      'A ultracavitação é um tratamento estético não invasivo que utiliza ondas de ultrassom de baixa frequência para atuar no tecido adiposo, auxiliando na redução de gordura localizada e na melhora do contorno corporal.',
    longDescription:
      'A ultracavitação é um tratamento estético não invasivo que utiliza ondas de ultrassom de baixa frequência para atuar no tecido adiposo, auxiliando na redução de gordura localizada e na melhora do contorno corporal.',
    duration: '60 min',
    price: 'R$ 210,00',
    image: est55,
    section: 'corporais',
  },
  {
    slug: 'Radiofrequência',
    title: 'Radiofrequência',
    subtitle: 'Radiofrequência – Redução de Medidas e  Flacidez .',
    shortDescription:
      'A radiofrequência é um tratamento estético não invasivo que utiliza energia eletromagnética para promover o aquecimento controlado das camadas mais profundas da pele, estimulando a produção de colágeno, elastina e redução das celulas de gordura.',
    longDescription:
      'A radiofrequência é um tratamento estético não invasivo que utiliza energia eletromagnética para promover o aquecimento controlado das camadas mais profundas da pele, estimulando a produção de colágeno, elastina e redução das celulas de gordura.',
    duration: '60 min',
    price: 'R$ 210,00',
    image: est66,
    section: 'corporais',
  },
];

export const getServiceBySlug = (slug) =>
  SERVICES.find((service) => service.slug === slug);
