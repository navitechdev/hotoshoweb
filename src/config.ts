// Contact Information
export const contactInfo = {
  phone: '+7 (977) 722-12-15',
  email: 'info@n-buryatii.ru',
  address: 'Республика Бурятия, г. Улан-Удэ, ул. Терешковой, 15',
  workingHours: 'Ежедневно с 9:00 до 20:00 по иркутскому времени',
  coordinates: {
    lat: 51.8333,
    lng: 107.6
  },
  additionalPhones: [
    '+7 (977) 722-12-15',
    '+7 (977) 722-12-15'
  ],
  legalInfo: {
    name: 'Наследие Бурятии',
    inn: '032345678901',
    ogrnip: '304032345600020'
  }
};

// Social Media Links
export const socialLinks = [
  {
    name: 'ВКонтакте',
    url: 'https://vk.com/nasledie_buryatii',
    icon: 'vk',
    color: 'bg-blue-600 hover:bg-blue-700',
    description: 'Наша группа ВКонтакте с актуальными новостями и фото щенков'
  },
  {
    name: 'Instagram',
    url: 'https://instagram.com/nasledie_buryatii',
    icon: 'instagram',
    color: 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600',
    description: 'Фото и видео наших собак в Instagram'
  },
  {
    name: 'YouTube',
    url: 'https://youtube.com/@nasledie_buryatii',
    icon: 'youtube',
    color: 'bg-red-600 hover:bg-red-700',
    description: 'Видео о наших собаках и щенках на YouTube'
  },
  {
    name: 'Telegram',
    url: 'https://t.me/nasledie_buryatii',
    icon: 'telegram',
    color: 'bg-blue-400 hover:bg-blue-500',
    description: 'Наш канал в Telegram с уведомлениями о новых помётах'
  },
  {
    name: 'WhatsApp',
    url: 'https://wa.me/79245556789',
    icon: 'whatsapp',
    color: 'bg-green-500 hover:bg-green-600',
    description: 'Написать в WhatsApp'
  }
];

// Navigation Links
export const navLinks = [
  { 
    name: 'Главная', 
    path: '/',
    description: 'Главная страница питомника Наследие Бурятии'
  },
  { 
    name: 'О питомнике', 
    path: '/about',
    description: 'Информация о нашем питомнике и нашей миссии'
  },
  { 
    name: 'Наши собаки', 
    path: '/dogs',
    description: 'Наши племенные производители и чемпионы'
  },
  { 
    name: 'Щенки', 
    path: '/puppies',
    description: 'Доступные щенки и планируемые помёты'
  },
  { 
    name: 'О породе', 
    path: '/breed',
    description: 'Всё о породе бурят-монгольский волкодав (хотошо)'
  },
  { 
    name: 'Контакты', 
    path: '/contact',
    description: 'Как с нами связаться и приехать в гости'
  },
];

// Site Metadata
export const siteMetadata = {
  title: 'Наследие Бурятии - Питомник бурят-монгольских волкодавов',
  description: 'Профессиональный питомник бурят-монгольских волкодавов (хотошо). Разведение и продажа щенков с отличной родословной.',
  author: 'Наследие Бурятии',
  siteUrl: 'https://n-buryatii.ru',
  logo: '/logo.png',
  keywords: [
    'бурят-монгольский волкодав',
    'хотошо',
    'питомник',
    'щенки',
    'купить щенка',
    'бурятская овчарка',
    'монгольская овчарка'
  ]
};

// API Endpoints
export const apiEndpoints = {
  contact: '/api/contact',
  subscribe: '/api/subscribe',
  application: '/api/application'
};
