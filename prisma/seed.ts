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
  await prisma.user.deleteMany();
}

// Функция создания собак
async function seedDogs() {
  console.log('🐕 Добавление собак...');
  const dogs = await Promise.all([
    prisma.dog.create({
      data: {
        name: 'Байкал',
        title: 'Чемпион России 2024',
        image: '/images/dog1.jpg',
        gender: 'male',
        age: '4 года',
      },
    }),
    prisma.dog.create({
      data: {
        name: 'Сибирь',
        title: 'Гранд Чемпион',
        image: '/images/dog2.jpg',
        gender: 'female',
        age: '5 лет',
      },
    }),
    prisma.dog.create({
      data: {
        name: 'Буран',
        title: 'Юный Чемпион',
        image: '/images/dog3.jpg',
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
        name: 'Алтай',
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
  await seedUser();

  console.log('\n✨ База данных успешно заполнена!');
  console.log('\n📊 Статистика:');
  console.log(`   Собак: ${dogs.length}`);
  console.log(`   Щенков: ${puppies.length}`);
  console.log(`   Изображений: ${images.length}`);
  console.log(`   Текстов: ${texts.length}`);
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
