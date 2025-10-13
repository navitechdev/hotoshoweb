/**
 * Скрипт для обновления URL собак в базе данных
 * Преобразует локальные пути /uploads/dogs/... в Cloudinary URLs
 * 
 * Использует migration-report.json для маппинга
 */

import { PrismaClient } from '@prisma/client';
import fs from 'fs/promises';
import path from 'path';

const prisma = new PrismaClient();

interface MigrationResult {
  file: string;
  success: boolean;
  cloudinaryUrl?: string;
  publicId?: string;
}

interface MigrationReport {
  total: number;
  success: number;
  failed: number;
  skipped: number;
  results: MigrationResult[];
}

async function updateDogUrls() {
  try {
    console.log('🔍 Читаем migration-report.json...');
    
    // Читаем отчет миграции
    const reportPath = path.join(process.cwd(), 'migration-report.json');
    const reportContent = await fs.readFile(reportPath, 'utf-8');
    const report: MigrationReport = JSON.parse(reportContent);

    // Создаем маппинг: filename -> cloudinaryUrl
    const urlMap = new Map<string, string>();
    
    report.results.forEach(result => {
      if (result.success && result.cloudinaryUrl) {
        // Извлекаем имя файла из пути
        const filename = path.basename(result.file);
        urlMap.set(filename, result.cloudinaryUrl);
      }
    });

    console.log(`📋 Найдено ${urlMap.size} Cloudinary URLs`);

    // Получаем всех собак из БД
    const dogs = await prisma.dog.findMany();
    console.log(`🐕 Найдено ${dogs.length} собак в базе данных`);

    let updated = 0;
    let skipped = 0;

    for (const dog of dogs) {
      console.log(`\n🔍 Обрабатываем: ${dog.name}`);
      console.log(`   Текущий URL: ${dog.image}`);

      // Если уже Cloudinary URL - пропускаем
      if (dog.image.startsWith('https://res.cloudinary.com')) {
        console.log(`   ✅ Уже Cloudinary URL`);
        skipped++;
        continue;
      }

      // Извлекаем filename из пути
      const filename = path.basename(dog.image);
      console.log(`   Файл: ${filename}`);

      // Ищем в маппинге
      const cloudinaryUrl = urlMap.get(filename);

      if (cloudinaryUrl) {
        console.log(`   ✅ Найден Cloudinary URL: ${cloudinaryUrl}`);

        // Обновляем в БД
        await prisma.dog.update({
          where: { id: dog.id },
          data: { image: cloudinaryUrl }
        });

        console.log(`   💾 Обновлено в БД`);
        updated++;
      } else {
        console.log(`   ⚠️  Cloudinary URL не найден для ${filename}`);
        skipped++;
      }
    }

    console.log('\n📊 Результаты:');
    console.log(`   ✅ Обновлено: ${updated}`);
    console.log(`   ⏭️  Пропущено: ${skipped}`);
    console.log(`   📝 Всего собак: ${dogs.length}`);

  } catch (error) {
    console.error('❌ Ошибка:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

// Запуск
updateDogUrls()
  .then(() => {
    console.log('\n✅ Миграция завершена!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Ошибка миграции:', error);
    process.exit(1);
  });
