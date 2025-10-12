const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = path.join(__dirname, '..', 'public', 'images');
const outputDir = path.join(__dirname, '..', 'public', 'images', 'optimized');

// Создать папку для оптимизированных изображений
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Настройки для разных типов изображений
const imageConfig = {
  // Большие фоновые изображения
  backgrounds: {
    maxWidth: 1920,
    maxHeight: 1080,
    quality: 75,
    files: ['hero-bg.jpg', 'BTbreed.jpg']
  },
  // Карточки собак
  dogs: {
    maxWidth: 800,
    maxHeight: 600,
    quality: 80,
    files: ['labrima.jpg', 'gohon.jpg', 'darja.jpg', 'dog1.jpg', 'dog2.jpg', 'dog3.jpg']
  },
  // Фото команды
  team: {
    maxWidth: 600,
    maxHeight: 600,
    quality: 80,
    files: ['team2.jpg', 'marat.jpg']
  },
  // Щенки
  puppies: {
    maxWidth: 800,
    maxHeight: 600,
    quality: 80,
    files: ['puppy1.jpg', 'puppy2.jpg']
  },
  // Остальные
  other: {
    maxWidth: 1200,
    maxHeight: 900,
    quality: 80,
    files: ['about.jpg', '1855.jpg']
  }
};

// Функция оптимизации изображения
async function optimizeImage(filename, config) {
  const inputPath = path.join(inputDir, filename);
  const outputPath = path.join(outputDir, filename);

  // Проверить существует ли файл
  if (!fs.existsSync(inputPath)) {
    console.log(`⚠️  Файл не найден: ${filename}`);
    return;
  }

  try {
    // Получить размер исходного файла
    const inputStats = fs.statSync(inputPath);
    const inputSize = inputStats.size;

    // Оптимизировать изображение
    await sharp(inputPath)
      .resize(config.maxWidth, config.maxHeight, {
        fit: 'inside',
        withoutEnlargement: true
      })
      .jpeg({
        quality: config.quality,
        progressive: true,
        mozjpeg: true
      })
      .toFile(outputPath);

    // Получить размер выходного файла
    const outputStats = fs.statSync(outputPath);
    const outputSize = outputStats.size;

    // Рассчитать экономию
    const saved = ((inputSize - outputSize) / inputSize * 100).toFixed(2);
    const savedMB = ((inputSize - outputSize) / 1024 / 1024).toFixed(2);

    console.log(`✅ ${filename}`);
    console.log(`   До: ${(inputSize / 1024 / 1024).toFixed(2)} MB`);
    console.log(`   После: ${(outputSize / 1024 / 1024).toFixed(2)} MB`);
    console.log(`   Сохранено: ${savedMB} MB (${saved}%)`);
    console.log('');

  } catch (error) {
    console.error(`❌ Ошибка при обработке ${filename}:`, error.message);
  }
}

// Главная функция
async function main() {
  console.log('🖼️  Начинаем оптимизацию изображений...\n');

  let totalInputSize = 0;
  let totalOutputSize = 0;
  let processedCount = 0;

  // Обработать каждую категорию
  for (const [category, config] of Object.entries(imageConfig)) {
    console.log(`📂 Категория: ${category}`);
    console.log(`   Настройки: ${config.maxWidth}x${config.maxHeight}, качество ${config.quality}%\n`);

    for (const file of config.files) {
      const inputPath = path.join(inputDir, file);
      if (fs.existsSync(inputPath)) {
        const inputSize = fs.statSync(inputPath).size;
        totalInputSize += inputSize;

        await optimizeImage(file, config);

        const outputPath = path.join(outputDir, file);
        if (fs.existsSync(outputPath)) {
          const outputSize = fs.statSync(outputPath).size;
          totalOutputSize += outputSize;
          processedCount++;
        }
      }
    }
  }

  // Итоговая статистика
  console.log('\n' + '='.repeat(50));
  console.log('📊 ИТОГИ ОПТИМИЗАЦИИ');
  console.log('='.repeat(50));
  console.log(`Обработано файлов: ${processedCount}`);
  console.log(`Исходный размер: ${(totalInputSize / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Конечный размер: ${(totalOutputSize / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Сохранено: ${((totalInputSize - totalOutputSize) / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Экономия: ${((totalInputSize - totalOutputSize) / totalInputSize * 100).toFixed(2)}%`);
  console.log('='.repeat(50));
  console.log('\n✨ Оптимизированные изображения сохранены в public/images/optimized/');
  console.log('\n📝 Следующие шаги:');
  console.log('   1. Проверьте качество изображений в папке optimized/');
  console.log('   2. Если всё хорошо, замените оригиналы:');
  console.log('      Copy-Item -Path "public/images/optimized/*" -Destination "public/images/" -Force');
  console.log('   3. Удалите папку optimized (необязательно)');
}

// Запустить оптимизацию
main().catch(console.error);
