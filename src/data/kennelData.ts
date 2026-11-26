export interface PuppyOption {
  id: 'macho' | 'femea';
  title: string;
  oldPrice: string;
  currentPrice: string;
  installmentText: string;
  ctaLabel: string;
  features: string[];
}

export interface BreederDog {
  id: string;
  name: string;
  role: 'Padreador' | 'Matriz';
  coat: string;
  coatLabel?: string;
  lineage: string;
  image: string;
  images?: string[];
  summary: string;
  healthTests: string[];
  temperament: string;
}

export interface DifferentialItem {
  id: string;
  title: string;
  subtitle: string;
  bgTint: string;
  iconColor: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  dogName: string;
  city: string;
  quote: string[];
  avatar: string;
}

export interface PhotoWallItem {
  id: string;
  clientName: string;
  dogName: string;
  image: string;
  tall?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const WHATSAPP_NUMBER = '5512988402202';
export const PHONE_DISPLAY = '(12) 98840-2202';
export const DEFAULT_WHATSAPP_MESSAGE =
  'Olá! Vim pelo site gostaria de saber mais informações sobre os filhotes de Lulu da Pomerânia disponíveis.';
export const getWhatsAppUrl = (message: string = DEFAULT_WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
export const LOCATION_DISPLAY = 'Localização: Jacareí/São Paulo';

export const PUPPY_OPTIONS: PuppyOption[] = [
  {
    id: 'macho',
    title: 'Filhotes Machos',
    oldPrice: 'De R$ 2.500',
    currentPrice: '1.980',
    installmentText: 'Parcelamento em até 12x no cartão*',
    ctaLabel: 'Comprar Macho',
    features: [
      'Atestado de pureza da raça (Pedigree CBKC).',
      'Atestado de saúde veterinário.',
      'Vacinação conforme a idade.',
      'Vermifugados.',
      'Microchip de identificação.',
      'Contrato de compra e venda.',
      'Suporte veterinário e orientação pós-chegada',
    ],
  },
  {
    id: 'femea',
    title: 'Lulu da Pomerânia Fêmea',
    oldPrice: 'De R$ 2.900',
    currentPrice: '2.200',
    installmentText: 'Parcelamento em até 12x no cartão*',
    ctaLabel: 'Comprar Fêmea',
    features: [
      'Atestado de pureza da raça (Pedigree CBKC).',
      'Atestado de saúde veterinário.',
      'Vacinação conforme a idade.',
      'Vermifugados.',
      'Microchip de identificação.',
      'Contrato de compra e venda.',
      'Suporte veterinário e orientação pós-chegada',
    ],
  },
];

export const BREEDER_DOGS: BreederDog[] = [
  {
    id: 'hunter',
    name: 'Papais',
    role: 'Padreador',
    coat: 'Blue Merle e Preto M.B',
    coatLabel: 'Pelagens: Blue Merle e Preto M.B',
    lineage: 'Linhagem Australiana & Show/Agility',
    image: '/assets/aistudio/Papai_Lulu_Blue_Merle_8e77786a.webp',
    images: [
      '/assets/aistudio/Papai_Lulu_Blue_Merle_8e77786a.webp',
      '/assets/aistudio/Papai_Lulu_Preto_de67996d.webp',
    ],
    summary:
      'Linhagem campeã com pelagem longa simétrica preto e branco. Livre de CEA, TNS, MDR1 e laudo oficial HD-A (livre de displasia).',
    healthTests: [
      'CEA (Anomalia do Olho do Collie): Livre / Normal',
      'Displasia Coxofemoral (HD): Grau A (Livre)',
      'TNS & MDR1: Negativo por DNA',
      'Pedigree CBKC com linhagem importada',
    ],
    temperament:
      'Equilibrado, extremamente focado no tutor, ágil e carinhoso com crianças.',
  },
  {
    id: 'luna',
    name: 'Mamães',
    role: 'Matriz',
    coat: 'Chocolate, Particolor e Laranja Sólido',
    coatLabel: 'Pelagens: Chocolate, Particolor e Laranja Sólido',
    lineage: 'Linhagem Europeia de Trabalho e Companhia',
    image: '/assets/aistudio/Mam_e_Lulu_Marron_3671330b.webp',
    images: [
      '/assets/aistudio/Mam_e_Lulu_Marron_3671330b.webp',
      '/assets/aistudio/Mam_e_Lulu_Parte_Collor_10d4a7d8.webp',
      '/assets/aistudio/Mam_e_Lulu_Laranja_5114a07a.webp',
    ],
    summary:
      'Pelagem Blue Merle marmorizada de subpelo denso e olhos expressivos. Testada por DNA e livre de CEA, CL, IGS e displasia.',
    healthTests: [
      'CEA & NCL (Ceroidolipofuscinose): Livre / Normal',
      'Displasia Coxofemoral (HD): Grau A (Livre)',
      'IGS & Glucosaminoglicanose: Negativo',
      'Acompanhamento oftalmológico anual em dia',
    ],
    temperament:
      'Dócil, altamente receptiva ao adestramento positivo e ótima mãe.',
  },
];

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    id: 'saude',
    title: 'Garantia de Saúde',
    subtitle: 'Confie na saúde do seu filhote, garantimos genética testada e atestado.',
    bgTint: '#E6F9F2',
    iconColor: '#1F9D6B',
  },
  {
    id: 'veterinario',
    title: 'Suporte Veterinário',
    subtitle: 'Tranquilidade inicial: suporte veterinário e orientação na adaptação.',
    bgTint: '#FFF4E6',
    iconColor: '#E58E1A',
  },
  {
    id: 'contrato',
    title: 'Contrato',
    subtitle: 'Seu investimento protegido com contrato oficial de compra e venda.',
    bgTint: '#F1EDFD',
    iconColor: '#6E56CF',
  },
  {
    id: 'vacinados',
    title: 'Vacinados',
    subtitle: 'Prontinho para brincar: vacinas importadas e vermifugação em dia.',
    bgTint: '#FEF3E2',
    iconColor: '#D98212',
  },
  {
    id: 'pedigree',
    title: 'Pedigree',
    subtitle: 'Microchip e Pedigree CBKC disponíveis para comprovar a linhagem.',
    bgTint: '#EBF0FB',
    iconColor: '#3B5BDB',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    clientName: 'Mariana',
    dogName: 'Teddy',
    city: 'São Paulo/SP',
    avatar: '/src/assets/images/br_cliente_mariana_teddy_1795626891720.jpg',
    quote: [
      'O Teddy chegou aqui em casa faz duas semanas e já tomou conta do sofá. Veio saudável, cheirosinho e sapeca kkk. Obrigada pelo carinho no atendimento do começo ao fim! 🐾',
    ],
  },
  {
    id: 't2',
    clientName: 'Rafael',
    dogName: 'Amora',
    city: 'Curitiba/PR',
    avatar: '/src/assets/images/br_cliente_rafael_amora_1795626893270.jpg',
    quote: [
      'A Amora é uma bolinha de pelo que não desgruda da gente nem um minuto. Eu tinha receio de comprar de outro estado, mas deu tudo certinho na entrega. Apaixonado demais! ❤️',
    ],
  },
  {
    id: 't3',
    clientName: 'Camila & Lucas',
    dogName: 'Simba',
    city: 'Florianópolis/SC',
    avatar: '/src/assets/images/br_cliente_camila_lucas_1795626895045.jpg',
    quote: [
      'Sempre sonhamos com um Lulu e o Simba é ainda mais lindo pessoalmente. Cheio de energia, esperto e já fez amizade com o prédio inteiro. Valeu cada segundo de espera! 😍',
    ],
  },
  {
    id: 't4',
    clientName: 'Fernanda',
    dogName: 'Theo e Lola',
    city: 'Porto Alegre/RS',
    avatar: '/src/assets/images/br_cliente_fernanda_dupla_1795626895929.jpg',
    quote: [
      'Pegamos a Lola pra fazer companhia pro Theo. No começo ele ficou meio enciumado, mas hoje dormem até juntinhos. Dá gosto ver os dois correndo pela sala! 🥰',
    ],
  },
  {
    id: 't5',
    clientName: 'Gabriel & Ana',
    dogName: 'Paçoca',
    city: 'Belo Horizonte/MG',
    avatar: '/src/assets/images/br_cliente_gabriel_ana_1795626897959.jpg',
    quote: [
      'O Paçoca virou o xodó da família. É super dócil e se adaptou muito rápido à nossa rotina. Tiraram todas as nossas dúvidas até depois que ele chegou. Recomendo de olhos fechados!',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: '1. O Lulu da Pomerânia se adapta bem à rotina da família?',
    answer:
      'Sim! O Lulu da Pomerânia é um cãozinho extremamente carinhoso, alegre e companheiro, que se adapta com facilidade tanto a famílias com crianças quanto a quem mora sozinho. Ele ama estar por perto e rapidamente conquista todo mundo na casa! ❤️',
  },
  {
    id: 'faq-2',
    question: '2. Posso ver fotos e vídeos dos filhotes antes de escolher?',
    answer:
      'Com certeza! Pelo WhatsApp enviamos fotos e vídeos atualizados dos filhotes disponíveis e dos pais, além de tirar todas as suas dúvidas direto com a médica-veterinária Carla Mallmann para você escolher seu companheiro com total segurança e transparência. ❤️',
  },
  {
    id: 'faq-3',
    question: '3. Os filhotes são vacinados e vermifugados?',
    answer:
      'Sim! Nossos filhotes são entregues com vacinação e vermifugação em dia, conforme a idade, além de atestado de saúde veterinário.',
  },
  {
    id: 'faq-4',
    question: '4. Como posso realizar a compra de um filhote?',
    answer:
      'É muito simples! Entre em contato conosco pelo WhatsApp, conheça os filhotes disponíveis e tire todas as suas dúvidas diretamente com a médica-veterinária Carla Mallmann. Ela terá prazer em ajudar você a encontrar seu novo companheiro! ❤️',
  },
  {
    id: 'faq-5',
    question: '5. Os filhotes possuem atestado de pureza da raça?',
    answer:
      'Sim! Nossos filhotes possuem Pedigree CBKC, que comprova sua genealogia e pureza da raça. ❤️',
  },
  {
    id: 'faq-6',
    question: '6. O que acompanha o filhote na entrega?',
    answer:
      'Nossos filhotes são entregues com Pedigree CBKC, atestado de saúde veterinário, vacinação conforme a idade, vermifugação, microchip de identificação e contrato de compra e venda.',
  },
  {
    id: 'faq-7',
    question: '7. Vocês entregam filhotes em outras cidades e estados?',
    answer:
      'Sim! Realizamos entregas para diversas regiões do Brasil. Entre em contato pelo WhatsApp para consultar as possibilidades e combinar os detalhes da entrega na sua cidade.',
  },
];
