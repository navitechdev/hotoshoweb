// Скрипт для первоначального заполнения базы данных
// Запуск: npx tsx prisma/seed.ts

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// Функция очистки базы данных
async function clearDatabase() {
  console.log('🗑️  Очистка существующих данных...');
  await prisma.puppy.deleteMany();
  await prisma.dog.deleteMany();
  await prisma.textContent.deleteMany();
  await prisma.image.deleteMany();
  await prisma.section.deleteMany();
  await prisma.user.deleteMany();
}

// Функция создания собак
async function seedDogs() {
  console.log('🐕 Добавление собак...');
  const dogs = await Promise.all([
    prisma.dog.create({
      data: {
        name: ' ДРБ Лабримэ',
        title: 'Чемпион России 2024',
        image: '/images/labrima.jpg',
        gender: 'male',
        age: '4 года',
      },
    }),
    prisma.dog.create({
      data: {
        name: 'Сибирь',
        title: 'Гранд Чемпион',
        image: '/images/gohon.jpg',
        gender: 'female',
        age: '5 лет',
      },
    }),
    prisma.dog.create({
      data: {
        name: 'Буран',
        title: 'Юный Чемпион',
        image: '/images/darja.jpg',
        gender: 'male',
        age: '2 года',
      },
    }),
  ]);
  console.log(`✅ Добавлено ${dogs.length} собак`);
  return dogs;
}

// Функция создания щенков
async function seedPuppies() {
  console.log('🐶 Добавление щенков...');
  const puppies = await Promise.all([
    prisma.puppy.create({
      data: {
        name: 'Амур',
        birthDate: '2025-01-15',
        image: '/images/puppy1.jpg',
        gender: 'male',
        price: '50000 ₽',
        available: true,
        description: 'Красивый щенок с отличной родословной',
      },
    }),
    prisma.puppy.create({
      data: {
        name: 'Тайга',
        birthDate: '2025-01-15',
        image: '/images/puppy2.jpg',
        gender: 'female',
        price: '55000 ₽',
        available: true,
        description: 'Активная и игривая девочка',
      },
    }),
    prisma.puppy.create({
      data: {
        name: 'ДРБ Гохон-Сэнхэ',
        birthDate: '2024-12-20',
        image: '/images/puppy1.jpg',
        gender: 'male',
        price: '45000 ₽',
        available: false,
        description: 'Зарезервирован',
      },
    }),
  ]);
  console.log(`✅ Добавлено ${puppies.length} щенков`);
  return puppies;
}

// Функция создания изображений
async function seedImages() {
  console.log('🖼️  Добавление изображений...');
  const images = await Promise.all([
    prisma.image.create({
      data: {
        url: '/images/hero-bg.jpg',
        alt: 'Главная фотография',
        section: 'hero',
      },
    }),
    prisma.image.create({
      data: {
        url: '/images/about.jpg',
        alt: 'О нас',
        section: 'about',
      },
    }),
    prisma.image.create({
      data: {
        url: '/images/breed-history.jpg',
        alt: 'История породы',
        section: 'breed',
      },
    }),
  ]);
  console.log(`✅ Добавлено ${images.length} изображений`);
  return images;
}

// Функция создания текстов
async function seedTexts() {
  console.log('📝 Добавление текстов...');
  const texts = await Promise.all([
    prisma.textContent.create({
      data: {
        text: 'Наследие Бурятии',
        section: 'hero',
        type: 'heading',
      },
    }),
    prisma.textContent.create({
      data: {
        text: 'Питомник хотошо - лучшие представители породы',
        section: 'hero',
        type: 'description',
      },
    }),
    prisma.textContent.create({
      data: {
        text: 'О питомнике',
        section: 'about',
        type: 'heading',
      },
    }),
    prisma.textContent.create({
      data: {
        text: 'Наш питомник занимается разведением бурят-монгольских собак с 2010 года.',
        section: 'about',
        type: 'paragraph',
      },
    }),
  ]);
  console.log(`✅ Добавлено ${texts.length} текстов`);
  return texts;
}

// Функция создания секций
async function seedSections() {
  console.log('📄 Добавление секций...');
  const sections = await Promise.all([
    // HOME PAGE - Hero Section
    prisma.section.create({
      data: {
        page: 'home',
        sectionType: 'hero',
        title: 'Хотошо - гордость Бурятии',
        subtitle: 'Сохранение и развитие аборигенной породы с любовью и заботой',
        description: 'Профессиональное разведение бурят-монгольских волкодавов',
        image: '/images/hero-bg.jpg',
        order: 0,
      },
    }),
    // HOME PAGE - Features
    prisma.section.create({
      data: {
        page: 'home',
        sectionType: 'feature',
        title: 'Чистокровные щенки',
        description: 'Все наши собаки имеют документы РКФ и происходят от титулованных производителей.',
        content: JSON.stringify({ icon: 'FaPaw' }),
        order: 1,
      },
    }),
    prisma.section.create({
      data: {
        page: 'home',
        sectionType: 'feature',
        title: 'Забота о здоровье',
        description: 'Все щенки проходят ветеринарный контроль, вакцинацию и дегельминтизацию.',
        content: JSON.stringify({ icon: 'FaHeart' }),
        order: 2,
      },
    }),
    prisma.section.create({
      data: {
        page: 'home',
        sectionType: 'feature',
        title: 'Пожизненная поддержка',
        description: 'Мы всегда на связи с нашими покупателями и готовы помочь советом в любое время.',
        content: JSON.stringify({ icon: 'FaShieldAlt' }),
        order: 3,
      },
    }),
    // ABOUT PAGE - Hero
    prisma.section.create({
      data: {
        page: 'about',
        sectionType: 'hero',
        title: 'О нашем питомнике',
        subtitle: 'Сохранение и развитие породы Хотошо/Бурятская собака с любовью и профессионализмом',
        image: '/images/about.jpg',
        order: 0,
      },
    }),
    // ABOUT PAGE - Stats
    prisma.section.create({
      data: {
        page: 'about',
        sectionType: 'stat',
        title: '10+',
        subtitle: 'Лет опыта',
        content: JSON.stringify({ icon: 'FaAward' }),
        order: 1,
      },
    }),
    prisma.section.create({
      data: {
        page: 'about',
        sectionType: 'stat',
        title: '50+',
        subtitle: 'Выпущенных щенков',
        content: JSON.stringify({ icon: 'FaPaw' }),
        order: 2,
      },
    }),
    prisma.section.create({
      data: {
        page: 'about',
        sectionType: 'stat',
        title: '100%',
        subtitle: 'Довольных клиентов',
        content: JSON.stringify({ icon: 'FaHeart' }),
        order: 3,
      },
    }),
    prisma.section.create({
      data: {
        page: 'about',
        sectionType: 'stat',
        title: '15+',
        subtitle: 'Чемпионов',
        content: JSON.stringify({ icon: 'FaShieldAlt' }),
        order: 4,
      },
    }),
    // ABOUT PAGE - Story
    prisma.section.create({
      data: {
        page: 'about',
        sectionType: 'story',
        title: 'Наша история',
        description: 'Питомник «Наследие Бурятии» был основан в 2010 году с целью сохранения и популяризации аборигенной породы Хотошо/Бурятская собака.',
        content: JSON.stringify({
          paragraphs: [
            'Начав с пары собак, сегодня мы гордимся тем, что являемся одним из ведущих питомников по разведению этой удивительной породы.',
            'Наш питомник зарегистрирован в Российской Кинологической Федерации (РКФ) и Международной Кинологической Федерации (FCI). Мы строго следуем стандартам породы и уделяем особое внимание здоровью, психике и рабочим качествам наших собак.'
          ]
        }),
        image: '/images/about.jpg',
        order: 5,
      },
    }),
    // ABOUT PAGE - Mission
    prisma.section.create({
      data: {
        page: 'about',
        sectionType: 'feature',
        title: 'Сохранение породы',
        description: 'Мы работаем над сохранением чистоты породы и её уникальных качеств, строго следуя стандартам и проводя тщательный отбор производителей.',
        content: JSON.stringify({ icon: 'FaPaw' }),
        order: 6,
      },
    }),
    prisma.section.create({
      data: {
        page: 'about',
        sectionType: 'feature',
        title: 'Здоровье и забота',
        description: 'Мы обеспечиваем нашим собакам отличные условия содержания, сбалансированное питание и регулярный ветеринарный контроль.',
        content: JSON.stringify({ icon: 'FaHeart' }),
        order: 7,
      },
    }),
    prisma.section.create({
      data: {
        page: 'about',
        sectionType: 'feature',
        title: 'Поддержка владельцев',
        description: 'Мы сопровождаем наших щенков на протяжении всей их жизни, предоставляя консультации и поддержку их новым владельцам.',
        content: JSON.stringify({ icon: 'FaUsers' }),
        order: 8,
      },
    }),
    // ABOUT PAGE - Team Members
    prisma.section.create({
      data: {
        page: 'about',
        sectionType: 'team-member',
        title: 'Никонова Инесса Владимировна',
        subtitle: 'Основатель питомника',
        description: 'Кинолог с 15-летним стажем, эксперт по породе бурят-монгольский волкодав.',
        image: '/images/marat.jpg',
        content: JSON.stringify({
          social: {
            instagram: '#',
            vk: '#',
            email: 'olga@n-buryatii.ru'
          }
        }),
        order: 9,
      },
    }),
    prisma.section.create({
      data: {
        page: 'about',
        sectionType: 'team-member',
        title: 'Сабиков Марат Файзуллаевич',
        subtitle: 'Главный ветеринар',
        description: 'Ветеринарный врач, хирург-травматолог, рентгенолог, стоматолог',
        image: '/images/team2.jpg',
        content: JSON.stringify({
          social: {
            instagram: '#',
            vk: '#',
            email: 'alex@n-buryatii.ru'
          }
        }),
        order: 10,
      },
    }),
    // BREED PAGE - Hero
    prisma.section.create({
      data: {
        page: 'breed',
        sectionType: 'hero',
        title: 'Хотошо/Бурятская собака',
        subtitle: 'Древняя аборигенная порода собак, верный друг и надежный защитник',
        order: 0,
      },
    }),
    // BREED PAGE - Characteristics
    prisma.section.create({
      data: {
        page: 'breed',
        sectionType: 'characteristic',
        title: 'Рост',
        description: '65-75 см (кобели), 60-70 см (суки)',
        order: 1,
      },
    }),
    prisma.section.create({
      data: {
        page: 'breed',
        sectionType: 'characteristic',
        title: 'Вес',
        description: '45-70 кг',
        order: 2,
      },
    }),
    // CONTACT PAGE - Hero
    prisma.section.create({
      data: {
        page: 'contact',
        sectionType: 'hero',
        title: 'Свяжитесь с нами',
        subtitle: 'У вас есть вопросы о наших собаках или хотите узнать больше о породе? Мы будем рады помочь!',
        order: 0,
      },
    }),
    // CONTACT PAGE - Contact Info
    prisma.section.create({
      data: {
        page: 'contact',
        sectionType: 'contact-info',
        title: 'Телефон',
        description: '+7 (123) 456-78-90',
        content: JSON.stringify({ type: 'phone' }),
        order: 1,
      },
    }),
    prisma.section.create({
      data: {
        page: 'contact',
        sectionType: 'contact-info',
        title: 'Email',
        description: 'info@nasledie-buryatii.ru',
        content: JSON.stringify({ type: 'email' }),
        order: 2,
      },
    }),
  ]);
  console.log(`✅ Добавлено ${sections.length} секций`);
  return sections;
}

// Функция создания пользователя
async function seedUser() {
  console.log('👤 Добавление пользователя...');
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const user = await prisma.user.create({
    data: {
      username: 'admin',
      password: hashedPassword,
      role: 'admin',
    },
  });
  console.log(`✅ Создан пользователь: ${user.username}`);
  return user;
}

async function main() {
  console.log('🌱 Начинаем заполнение базы данных...');

  // Очистка данных (осторожно!)
  await clearDatabase();

  // Создание данных
  const dogs = await seedDogs();
  const puppies = await seedPuppies();
  const images = await seedImages();
  const texts = await seedTexts();
  const sections = await seedSections();
  await seedUser();

  console.log('\n✨ База данных успешно заполнена!');
  console.log('\n📊 Статистика:');
  console.log(`   Собак: ${dogs.length}`);
  console.log(`   Щенков: ${puppies.length}`);
  console.log(`   Изображений: ${images.length}`);
  console.log(`   Текстов: ${texts.length}`);
  console.log(`   Секций: ${sections.length}`);
  console.log(`   Пользователей: 1`);
}

main()
  .catch((e) => {
    console.error('❌ Ошибка:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
