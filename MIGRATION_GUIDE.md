# 📤 Миграция изображений в Cloudinary

## 🎯 Цель

Перенести все существующие изображения с локального хранилища (`public/images` и `public/uploads`) в Cloudinary.

---

## 📦 Подготовка

### 1. Убедитесь, что установлены зависимости

```bash
npm install --save-dev dotenv
```

✅ Уже установлены:
- `cloudinary`
- `next-cloudinary`

### 2. Проверьте .env.local

```bash
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=diodyqqes
CLOUDINARY_API_KEY=456132569387447
CLOUDINARY_API_SECRET=RO__PXCUS0iQizXM2C7DGONm5L8
```

---

## 🚀 Запуск миграции

### Вариант 1: JavaScript (рекомендуется)

```bash
node scripts/migrate-to-cloudinary.js
```

### Вариант 2: TypeScript

```bash
npx ts-node scripts/migrate-to-cloudinary.ts
```

---

## 📁 Что будет мигрировано

Скрипт автоматически найдет и загрузит изображения из:

### 1. **public/images/** → `kennel/images`
Найдено файлов: **15**
```
1855.jpg, about.jpg, BTbreed.jpg, darja.jpg, dog1.jpg, dog2.jpg, 
dog3.jpg, gohon.jpg, hero-bg.jpg, jamba.jpg, labrima.jpg, marat.jpg,
puppy1.jpg, puppy2.jpg, team2.jpg
```

### 2. **public/uploads/dogs/** → `kennel/dogs`
Найдено файлов: **4**
```
-1760303498533-vb73cy.jpg
-1760303499601-1mjwau.jpg
0u7a4540.jpg-1760305523139-cmvcg3pvps.jpg
hara.jpg-1760304153509-nf7yxcy00i.jpg
```

### 3. **public/uploads/puppies/** → `kennel/puppies`
Найдено файлов: **0** (пусто)

### 4. **public/uploads/images/** → `kennel/images`
Найдено файлов: **0** (пусто)

**Всего файлов для миграции: ~19**

---

## 📊 Процесс миграции

Скрипт будет:

1. ✅ Читать каждую папку
2. ✅ Находить все изображения (.jpg, .jpeg, .png, .webp, .gif)
3. ✅ Загружать в Cloudinary с оптимизацией:
   - Максимальный размер: 1920x1080
   - Качество: auto:good
   - Формат: автоматический (WebP/AVIF)
4. ✅ Выводить прогресс в консоль
5. ✅ Сохранять отчет в `migration-report.json`

### Пример вывода:

```
🚀 Начало миграции изображений в Cloudinary

Cloud Name: diodyqqes
API Key: ✅ Установлен
API Secret: ✅ Установлен

📁 Миграция папки: public/images → kennel/images
  Найдено изображений: 15
  📤 Загрузка: 1855.jpg...
    ✅ Успешно: https://res.cloudinary.com/diodyqqes/image/upload/...
  📤 Загрузка: about.jpg...
    ✅ Успешно: https://res.cloudinary.com/diodyqqes/image/upload/...
  ...

============================================================
📊 ИТОГОВАЯ СТАТИСТИКА
============================================================
Всего обработано: 19
✅ Успешно:       19
❌ Ошибки:        0
⏭️  Пропущено:     0
============================================================

📄 Отчет сохранён: migration-report.json

✅ УСПЕШНО МИГРИРОВАННЫЕ ФАЙЛЫ:
  1855.jpg
    → https://res.cloudinary.com/diodyqqes/image/upload/v.../kennel/images/1855.jpg
  ...

🎉 Миграция завершена!
```

---

## 📄 Отчет миграции

После завершения будет создан файл `migration-report.json`:

```json
{
  "total": 19,
  "success": 19,
  "failed": 0,
  "skipped": 0,
  "results": [
    {
      "file": "d:\\Project\\sait\\public\\images\\1855.jpg",
      "success": true,
      "cloudinaryUrl": "https://res.cloudinary.com/diodyqqes/image/upload/v.../kennel/images/1855.jpg",
      "publicId": "kennel/images/1855"
    },
    ...
  ]
}
```

---

## 📝 После миграции

### 1. Проверьте Cloudinary Dashboard

```
https://console.cloudinary.com/console/c-diodyqqes/media_library
```

Должны появиться папки:
- `kennel/images/` - 15+ файлов
- `kennel/dogs/` - 4+ файлов
- `kennel/puppies/` - файлы щенков

### 2. Обновите URL в коде

Откройте `migration-report.json` и найдите соответствие:

**Старый URL:**
```
/images/hero-bg.jpg
/uploads/dogs/hara.jpg
```

**Новый URL:**
```
https://res.cloudinary.com/diodyqqes/image/upload/.../kennel/images/hero-bg.jpg
https://res.cloudinary.com/diodyqqes/image/upload/.../kennel/dogs/hara.jpg
```

### 3. Найдите и замените в коде

```bash
# Найти все упоминания старых путей
grep -r "/images/" src/
grep -r "/uploads/" src/
grep -r "public/images" src/
```

### 4. Используйте Cloudinary URL Helper

Вместо прямых URL используйте функцию:

```tsx
import { getCloudinaryUrl } from '@/lib/cloudinary';

// Вместо
const url = "/images/hero-bg.jpg";

// Используйте
const url = getCloudinaryUrl("kennel/images/hero-bg", {
  width: 1920,
  height: 1080,
  format: 'webp'
});
```

### 5. Проверьте работу сайта

```bash
npm run dev
# Откройте http://localhost:3001
# Проверьте отображение всех изображений
```

### 6. Резервное копирование (опционально)

Перед удалением старых файлов сделайте backup:

```bash
# Создайте архив
Compress-Archive -Path public/images, public/uploads -DestinationPath backup-images.zip

# Или скопируйте в другую папку
Copy-Item -Path public/images -Destination backup/images -Recurse
Copy-Item -Path public/uploads -Destination backup/uploads -Recurse
```

### 7. Удалите старые файлы (после проверки!)

```bash
# ВНИМАНИЕ: Делайте это только после полной проверки!

# Удалить загруженные файлы
Remove-Item -Path "public/uploads/dogs/*.jpg" -Force
Remove-Item -Path "public/uploads/puppies/*.jpg" -Force
Remove-Item -Path "public/uploads/images/*.jpg" -Force

# Можете оставить .gitkeep файлы
```

---

## 🔄 Повторная миграция

Если нужно добавить новые файлы:

```bash
# 1. Добавьте файлы в public/images или public/uploads
# 2. Запустите скрипт снова
node scripts/migrate-to-cloudinary.js

# Cloudinary автоматически пропустит дубликаты
# или обновит существующие файлы
```

---

## ⚠️ Важные моменты

### Ограничения бесплатного плана

- **25 GB** хранилища
- **25 GB/месяц** bandwidth
- **25,000** трансформаций

**Ваша миграция:** ~19 файлов × ~500KB ≈ **10MB** (отлично!)

### Скорость миграции

- Задержка между файлами: **500ms**
- Примерное время для 19 файлов: **~10-15 секунд**
- Прогресс выводится в реальном времени

### Что делать при ошибках

Если возникли ошибки (например, "Rate limit exceeded"):

1. Увеличьте задержку в скрипте:
   ```js
   await new Promise(resolve => setTimeout(resolve, 1000)); // 1 секунда
   ```

2. Запустите миграцию по частям:
   - Сначала только public/images
   - Потом только public/uploads

3. Проверьте credentials в .env.local

---

## 🎯 Следующие шаги

После успешной миграции:

1. ✅ Все новые загрузки уже идут в Cloudinary
2. ✅ Старые изображения тоже в Cloudinary
3. ✅ Обновите URL в коде на Cloudinary URLs
4. ✅ Проверьте работу сайта
5. ✅ Удалите старые файлы (опционально)

---

**Готовы начать миграцию?**

```bash
node scripts/migrate-to-cloudinary.js
```

🚀 **Запускайте!**
