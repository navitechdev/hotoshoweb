/**
 * Скрипт для исправления HTTP URLs на HTTPS в базе данных
 */

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function fixHttpUrls() {
  try {
    console.log('🔍 Ищем HTTP URLs...');

    // Получаем всех собак и щенков
    const dogs = await prisma.dog.findMany();
    const puppies = await prisma.puppy.findMany();

    let updated = 0;

    // Обрабатываем собак
    for (const dog of dogs) {
      if (dog.image.startsWith('http://res.cloudinary.com')) {
        const httpsUrl = dog.image.replace('http://', 'https://');
        console.log(`\n🐕 ${dog.name}`);
        console.log(`   ❌ HTTP: ${dog.image}`);
        console.log(`   ✅ HTTPS: ${httpsUrl}`);

        await prisma.dog.update({
          where: { id: dog.id },
          data: { image: httpsUrl }
        });

        updated++;
      }
    }

    // Обрабатываем щенков
    for (const puppy of puppies) {
      if (puppy.image.startsWith('http://res.cloudinary.com')) {
        const httpsUrl = puppy.image.replace('http://', 'https://');
        console.log(`\n🐶 ${puppy.name}`);
        console.log(`   ❌ HTTP: ${puppy.image}`);
        console.log(`   ✅ HTTPS: ${httpsUrl}`);

        await prisma.puppy.update({
          where: { id: puppy.id },
          data: { image: httpsUrl }
        });

        updated++;
      }
    }

    console.log(`\n📊 Обновлено ${updated} записей`);

  } catch (error) {
    console.error('❌ Ошибка:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

fixHttpUrls()
  .then(() => {
    console.log('\n✅ Готово!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Ошибка:', error);
    process.exit(1);
  });
