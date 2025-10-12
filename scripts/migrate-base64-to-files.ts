/**
 * Скрипт миграции Base64 изображений в файловую систему
 *
 * Этот скрипт:
 * 1. Извлекает все изображения из базы данных (dogs, puppies, images)
 * 2. Конвертирует Base64 в файлы
 * 3. Сохраняет файлы в public/uploads/{type}/
 * 4. Обновляет пути в базе данных
 *
 * Использование:
 * npx ts-node scripts/migrate-base64-to-files.ts
 */

import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient();

interface MigrationStats {
  total: number;
  migrated: number;
  skipped: number;
  errors: number;
}

/**
 * Проверяет, является ли строка Base64 изображением
 */
function isBase64Image(str: string): boolean {
  return str.startsWith('data:image/');
}

/**
 * Конвертирует Base64 строку в Buffer
 */
function base64ToBuffer(base64: string): Buffer {
  // Извлекаем MIME тип и данные
  const matches = base64.match(/^data:image\/([a-zA-Z]+);base64,(.+)$/);
  if (!matches || matches.length !== 3) {
    throw new Error('Invalid base64 image format');
  }

  const base64Data = matches[2];
  return Buffer.from(base64Data, 'base64');
}

/**
 * Получает расширение файла из MIME типа
 */
function getExtensionFromMimeType(base64: string): string {
  const matches = base64.match(/^data:image\/([a-zA-Z]+);base64,/);
  if (!matches || matches.length < 2) {
    return 'jpg'; // По умолчанию
  }

  const mimeType = matches[1].toLowerCase();
  const extensionMap: Record<string, string> = {
    'jpeg': 'jpg',
    'png': 'png',
    'gif': 'gif',
    'webp': 'webp',
    'svg+xml': 'svg'
  };

  return extensionMap[mimeType] || 'jpg';
}

/**
 * Создает уникальное имя файла
 */
function generateFilename(name: string, extension: string): string {
  // Очищаем имя от специальных символов
  const cleanName = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);

  return `${cleanName}-${timestamp}-${random}.${extension}`;
}

/**
 * Сохраняет Base64 изображение как файл
 */
async function saveBase64AsFile(
  base64: string,
  name: string,
  type: 'dogs' | 'puppies' | 'images'
): Promise<string> {
  try {
    // Получаем расширение и создаем имя файла
    const extension = getExtensionFromMimeType(base64);
    const filename = generateFilename(name, extension);

    // Определяем путь к директории
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', type);

    // Создаем директорию, если не существует
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    // Конвертируем Base64 в Buffer
    const buffer = base64ToBuffer(base64);

    // Сохраняем файл
    const filePath = path.join(uploadDir, filename);
    fs.writeFileSync(filePath, buffer);

    // Возвращаем публичный URL
    return `/uploads/${type}/${filename}`;
  } catch (error) {
    console.error(`Error saving file for ${name}:`, error);
    throw error;
  }
}

/**
 * Мигрирует собак
 */
async function migrateDogs(): Promise<MigrationStats> {
  const stats: MigrationStats = { total: 0, migrated: 0, skipped: 0, errors: 0 };

  try {
    const dogs = await prisma.dog.findMany();
    stats.total = dogs.length;

    console.log(`\n🐕 Найдено ${dogs.length} собак...`);

    for (const dog of dogs) {
      try {
        // Проверяем, есть ли изображение и является ли оно Base64
        if (!dog.image) {
          console.log(`⏭️  ${dog.name}: нет изображения, пропускаем`);
          stats.skipped++;
          continue;
        }

        if (!isBase64Image(dog.image)) {
          console.log(`⏭️  ${dog.name}: изображение уже является файлом (${dog.image}), пропускаем`);
          stats.skipped++;
          continue;
        }

        // Сохраняем Base64 как файл
        console.log(`🔄 ${dog.name}: конвертируем Base64...`);
        const fileUrl = await saveBase64AsFile(dog.image, dog.name, 'dogs');

        // Обновляем запись в БД
        await prisma.dog.update({
          where: { id: dog.id },
          data: { image: fileUrl }
        });

        console.log(`✅ ${dog.name}: успешно мигрировано -> ${fileUrl}`);
        stats.migrated++;
      } catch (error) {
        console.error(`❌ ${dog.name}: ошибка миграции:`, error);
        stats.errors++;
      }
    }
  } catch (error) {
    console.error('Ошибка при миграции собак:', error);
  }

  return stats;
}

/**
 * Мигрирует щенков
 */
async function migratePuppies(): Promise<MigrationStats> {
  const stats: MigrationStats = { total: 0, migrated: 0, skipped: 0, errors: 0 };

  try {
    const puppies = await prisma.puppy.findMany();
    stats.total = puppies.length;

    console.log(`\n🐶 Найдено ${puppies.length} щенков...`);

    for (const puppy of puppies) {
      try {
        if (!puppy.image) {
          console.log(`⏭️  ${puppy.name}: нет изображения, пропускаем`);
          stats.skipped++;
          continue;
        }

        if (!isBase64Image(puppy.image)) {
          console.log(`⏭️  ${puppy.name}: изображение уже является файлом (${puppy.image}), пропускаем`);
          stats.skipped++;
          continue;
        }

        console.log(`🔄 ${puppy.name}: конвертируем Base64...`);
        const fileUrl = await saveBase64AsFile(puppy.image, puppy.name, 'puppies');

        await prisma.puppy.update({
          where: { id: puppy.id },
          data: { image: fileUrl }
        });

        console.log(`✅ ${puppy.name}: успешно мигрировано -> ${fileUrl}`);
        stats.migrated++;
      } catch (error) {
        console.error(`❌ ${puppy.name}: ошибка миграции:`, error);
        stats.errors++;
      }
    }
  } catch (error) {
    console.error('Ошибка при миграции щенков:', error);
  }

  return stats;
}

/**
 * Мигрирует общие изображения
 */
async function migrateImages(): Promise<MigrationStats> {
  const stats: MigrationStats = { total: 0, migrated: 0, skipped: 0, errors: 0 };

  try {
    const images = await prisma.image.findMany();
    stats.total = images.length;

    console.log(`\n🖼️  Найдено ${images.length} изображений...`);

    for (const image of images) {
      try {
        if (!image.url) {
          console.log(`⏭️  Image ${image.id}: нет URL, пропускаем`);
          stats.skipped++;
          continue;
        }

        if (!isBase64Image(image.url)) {
          console.log(`⏭️  Image ${image.id}: изображение уже является файлом (${image.url}), пропускаем`);
          stats.skipped++;
          continue;
        }

        console.log(`🔄 Image ${image.id}: конвертируем Base64...`);
        const name = image.alt || `image-${image.id}`;
        const fileUrl = await saveBase64AsFile(image.url, name, 'images');

        await prisma.image.update({
          where: { id: image.id },
          data: { url: fileUrl }
        });

        console.log(`✅ Image ${image.id}: успешно мигрировано -> ${fileUrl}`);
        stats.migrated++;
      } catch (error) {
        console.error(`❌ Image ${image.id}: ошибка миграции:`, error);
        stats.errors++;
      }
    }
  } catch (error) {
    console.error('Ошибка при миграции изображений:', error);
  }

  return stats;
}

/**
 * Основная функция миграции
 */
async function main() {
  console.log('🚀 Начинаем миграцию Base64 изображений в файловую систему...\n');
  console.log('=' .repeat(60));

  const startTime = Date.now();

  // Мигрируем все типы изображений
  const dogsStats = await migrateDogs();
  const puppiesStats = await migratePuppies();
  const imagesStats = await migrateImages();

  // Общая статистика
  const totalStats: MigrationStats = {
    total: dogsStats.total + puppiesStats.total + imagesStats.total,
    migrated: dogsStats.migrated + puppiesStats.migrated + imagesStats.migrated,
    skipped: dogsStats.skipped + puppiesStats.skipped + imagesStats.skipped,
    errors: dogsStats.errors + puppiesStats.errors + imagesStats.errors,
  };

  const endTime = Date.now();
  const duration = ((endTime - startTime) / 1000).toFixed(2);

  // Выводим итоговую статистику
  console.log('\n' + '='.repeat(60));
  console.log('\n📊 ИТОГОВАЯ СТАТИСТИКА:\n');
  console.log(`Всего записей:        ${totalStats.total}`);
  console.log(`✅ Успешно мигрировано: ${totalStats.migrated}`);
  console.log(`⏭️  Пропущено:          ${totalStats.skipped}`);
  console.log(`❌ Ошибок:              ${totalStats.errors}`);
  console.log(`\n⏱️  Время выполнения:   ${duration} секунд`);

  if (totalStats.errors > 0) {
    console.log('\n⚠️  Миграция завершена с ошибками. Проверьте логи выше.');
    process.exit(1);
  } else if (totalStats.migrated === 0) {
    console.log('\n✅ Все изображения уже мигрированы!');
  } else {
    console.log('\n✅ Миграция успешно завершена!');
  }
}

// Запускаем миграцию
main()
  .catch((error) => {
    console.error('\n💥 Критическая ошибка:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
