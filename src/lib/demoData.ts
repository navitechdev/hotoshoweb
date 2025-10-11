// Демо-данные для админ-панели питомника
export const demoContent = {
  images: [
    {
      id: "img_hero_1",
      url: "/images/hero-bg.jpg",
      alt: "Бурятская собака на природе",
      section: "hero"
    },
    {
      id: "img_about_1",
      url: "/images/about.jpg",
      alt: "О нашем питомнике",
      section: "about"
    },
    {
      id: "img_breed_1",
      url: "/images/breed-history.jpg",
      alt: "История породы Хотошо",
      section: "breed"
    },
    {
      id: "img_dog_1",
      url: "/images/labrima.jpg",
      alt: "Производитель питомника",
      section: "dogs"
    },
    {
      id: "img_dog_2",
      url: "/images/gohon.jpg",
      alt: "Производитель питомника",
      section: "dogs"
    },
    {
      id: "img_puppy_1",
      url: "/images/puppy1.jpg",
      alt: "Щенок на продажу",
      section: "puppies"
    },
    {
      id: "img_puppy_2",
      url: "/images/puppy2.jpg",
      alt: "Щенок на продажу",
      section: "puppies"
    }
  ],
  texts: [
    {
      id: "text_hero_heading",
      text: "Питомник Хотошо",
      type: "heading",
      section: "hero"
    },
    {
      id: "text_hero_subtitle",
      text: "Бурятская собака - гордость Бурятии",
      type: "paragraph",
      section: "hero"
    },
    {
      id: "text_about_heading",
      text: "О нашем питомнике",
      type: "heading",
      section: "about"
    },
    {
      id: "text_about_content",
      text: "Наш питомник специализируется на разведении бурятских собак породы Хотошо. Мы гордимся нашими производителями и заботимся о здоровье каждого щенка.",
      type: "paragraph",
      section: "about"
    },
    {
      id: "text_breed_heading",
      text: "О породе Хотошо",
      type: "heading",
      section: "breed"
    },
    {
      id: "text_breed_description",
      text: "Бурятская собака Хотошо - древняя порода, выведенная народами Бурятии. Эти собаки отличаются силой, выносливостью и преданностью.",
      type: "paragraph",
      section: "breed"
    }
  ],
  dogs: [
    {
      id: 1,
      name: " ДРБ Лабримэ",
      age: "5 лет",
      gender: "male",
      title: "Чемпион России 2023",
      image: "/images/labrima.jpg"
    },
    {
      id: 2,
      name: "Алтана",
      age: "4 года",
      gender: "female",
      title: "Чемпион породы 2022",
      image: "/images/gohon.jpg"
    },
    {
      id: 3,
      name: "Саян",
      age: "6 лет",
      gender: "male",
      title: "Гранд Чемпион",
      image: "/images/darja.jpg"
    }
  ],
  puppies: [
    {
      id: 1,
      name: "Буян",
      birthDate: "15.01.2025",
      gender: "male",
      description: "Активный и игривый щенок с отличной родословной",
      image: "/images/puppy1.jpg",
      price: "50000 руб.",
      available: true
    },
    {
      id: 2,
      name: "Алтана",
      birthDate: "15.01.2025",
      gender: "female",
      description: "Спокойная и ласковая девочка",
      image: "/images/puppy2.jpg",
      price: "55000 руб.",
      available: true
    }
  ]
};

// Функция для загрузки демо-данных
export const loadDemoData = () => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('kennel_site_content', JSON.stringify(demoContent));
    console.log('✅ Демо-данные загружены в localStorage');
  }
};

// Проверка наличия данных
export const hasData = () => {
  if (typeof window === 'undefined') return false;
  const stored = localStorage.getItem('kennel_site_content');
  return stored !== null;
};
