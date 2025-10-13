/**
 * Скрипт миграции изображений из локального хранилища в Cloudinary
 * 
 * Использование:
 * npx ts-node scripts/migrate-to-cloudinary.ts
 */

import fs from 'fs';
import path from 'path';
import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';

// Загружаем переменные окружения
dotenv.config({ path: '.env.local' });

// Конфигурация Cloudinary
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true
});

interface MigrationResult {
  file: string;
  success: boolean;
  cloudinaryUrl?: string;
  publicId?: string;
  error?: string;
}

interface MigrationStats {
  total: number;
  success: number;
  failed: number;
  skipped: number;
  results: MigrationResult[];
}

/**
 * Загрузка файла в Cloudinary
 */
async function uploadToCloudinary(
  filePath: string,
  folder: string
): Promise<{ success: boolean; url?: string; publicId?: string; error?: string }> {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder: `kennel/${folder}`,
      resource_type: 'image',
      quality: 'auto:good',
      transformation: [
        { width: 1920, height: 1080, crop: 'limit' },
        { quality: 'auto:good' }
      ]
    });

    return {
      success: true,
      url: result.secure_url,
      publicId: result.public_id
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Получение всех изображений из директории
 */
function getImagesFromDirectory(dir: string): string[] {
  if (!fs.existsSync(dir)) {
    return [];
  }

  const files = fs.readdirSync(dir);
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];
  
  return files.filter(file => {
    const ext = path.extname(file).toLowerCase();
    return imageExtensions.includes(ext) && file !== '.gitkeep';
  });
}

/**
 * Миграция папки
 */
async function migrateFolder(
  sourcePath: string,
  cloudinaryFolder: string,
  stats: MigrationStats
): Promise<void> {
  console.log(`\n📁 Миграция папки: ${sourcePath} → kennel/${cloudinaryFolder}`);
  
  const images = getImagesFromDirectory(sourcePath);
  
  if (images.length === 0) {
    console.log(`  ⚠️  Нет изображений для миграции`);
    return;
  }

  console.log(`  Найдено изображений: ${images.length}`);

  for (const image of images) {
    const filePath = path.join(sourcePath, image);
    stats.total++;

    console.log(`  📤 Загрузка: ${image}...`);

    const result = await uploadToCloudinary(filePath, cloudinaryFolder);

    if (result.success) {
      stats.success++;
      console.log(`    ✅ Успешно: ${result.url}`);
      
      stats.results.push({
        file: filePath,
        success: true,
        cloudinaryUrl: result.url,
        publicId: result.publicId
      });
    } else {
      stats.failed++;
      console.log(`    ❌ Ошибка: ${result.error}`);
      
      stats.results.push({
        file: filePath,
        success: false,
        error: result.error
      });
    }

    // Небольшая задержка, чтобы не перегружать API
    await new Promise(resolve => setTimeout(resolve, 500));
  }
}

/**
 * Основная функция миграции
 */
async function main() {
  console.log('🚀 Начало миграции изображений в Cloudinary\n');
  console.log('Cloud Name:', process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME);
  console.log('API Key:', process.env.CLOUDINARY_API_KEY ? '✅ Установлен' : '❌ Не найден');
  console.log('API Secret:', process.env.CLOUDINARY_API_SECRET ? '✅ Установлен' : '❌ Не найден');

  if (!process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
    console.error('\n❌ Ошибка: Cloudinary credentials не настроены!');
    console.error('Создайте файл .env.local с необходимыми переменными.');
    process.exit(1);
  }

  const stats: MigrationStats = {
    total: 0,
    success: 0,
    failed: 0,
    skipped: 0,
    results: []
  };

  try {
    // Миграция основных изображений из /public/images
    await migrateFolder(
      path.join(process.cwd(), 'public', 'images'),
      'images',
      stats
    );

    // Миграция загруженных собак
    await migrateFolder(
      path.join(process.cwd(), 'public', 'uploads', 'dogs'),
      'dogs',
      stats
    );

    // Миграция загруженных щенков
    await migrateFolder(
      path.join(process.cwd(), 'public', 'uploads', 'puppies'),
      'puppies',
      stats
    );

    // Миграция загруженных изображений
    await migrateFolder(
      path.join(process.cwd(), 'public', 'uploads', 'images'),
      'images',
      stats
    );

    // Вывод статистики
    console.log('\n' + '='.repeat(60));
    console.log('📊 ИТОГОВАЯ СТАТИСТИКА');
    console.log('='.repeat(60));
    console.log(`Всего обработано: ${stats.total}`);
    console.log(`✅ Успешно:       ${stats.success}`);
    console.log(`❌ Ошибки:        ${stats.failed}`);
    console.log(`⏭️  Пропущено:     ${stats.skipped}`);
    console.log('='.repeat(60));

    // Сохранение отчета
    const reportPath = path.join(process.cwd(), 'migration-report.json');
    fs.writeFileSync(reportPath, JSON.stringify(stats, null, 2));
    console.log(`\n📄 Отчет сохранён: ${reportPath}`);

    // Вывод списка успешно мигрированных файлов
    if (stats.success > 0) {
      console.log('\n✅ УСПЕШНО МИГРИРОВАННЫЕ ФАЙЛЫ:');
      stats.results
        .filter(r => r.success)
        .forEach(r => {
          console.log(`  ${path.basename(r.file)}`);
          console.log(`    → ${r.cloudinaryUrl}`);
        });
    }

    // Вывод списка ошибок
    if (stats.failed > 0) {
      console.log('\n❌ ОШИБКИ:');
      stats.results
        .filter(r => !r.success)
        .forEach(r => {
          console.log(`  ${path.basename(r.file)}: ${r.error}`);
        });
    }

    console.log('\n🎉 Миграция завершена!');

    // Инструкции по обновлению кода
    if (stats.success > 0) {
      console.log('\n📝 СЛЕДУЮЩИЕ ШАГИ:');
      console.log('1. Откройте migration-report.json');
      console.log('2. Обновите URL изображений в вашем коде/базе данных');
      console.log('3. Замените старые URL на новые Cloudinary URLs');
      console.log('4. Проверьте работу сайта');
      console.log('5. После проверки можете удалить старые файлы из public/');
    }

  } catch (error: any) {
    console.error('\n❌ Критическая ошибка:', error.message);
    process.exit(1);
  }
}

// Запуск
main().catch(console.error);
