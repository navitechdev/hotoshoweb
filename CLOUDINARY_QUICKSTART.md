# 🌤️ Cloudinary Integration - Quick Start

## ✅ Что добавлено

### Новые файлы

1. **src/lib/cloudinary.ts** - Cloudinary SDK и утилиты
2. **src/pages/api/upload-cloudinary.ts** - API endpoint для загрузки
3. **CLOUDINARY_GUIDE.md** - Полная документация

### Обновлённые файлы

1. **src/lib/uploadUtils.ts** - Поддержка Cloudinary + локальной загрузки

---

## 🚀 Быстрый старт

### 1. Установка зависимостей

```bash
npm install cloudinary next-cloudinary
```

✅ **Статус:** Установлено

### 2. Настройка переменных окружения

Создайте файл `.env.local` в корне проекта:

```bash
# Cloudinary credentials (получите на https://cloudinary.com)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

**Где взять credentials:**

1. Зарегистрируйтесь на <https://cloudinary.com/users/register/free>
2. После регистрации перейдите в Dashboard
3. Скопируйте:
   - **Cloud Name** (видно в URL)
   - **API Key**
   - **API Secret**

### 3. Использование

```tsx
import { uploadToCloudinary } from '@/lib/uploadUtils';

const handleUpload = async (file: File) => {
  const result = await uploadToCloudinary(file, 'dogs');
  
  if (result.success) {
    console.log('✅ URL:', result.secureUrl);
    console.log('✅ Public ID:', result.publicId);
    // Сохраните result.secureUrl в базу данных
  }
};
```

---

## 📊 Изменения в коде

### uploadUtils.ts

#### ДО

```tsx
// Только локальная загрузка
const result = await uploadImage(file, 'dogs');
```

#### ПОСЛЕ

```tsx
// Cloudinary (по умолчанию)
const result = await uploadToCloudinary(file, 'dogs');

// Или с опциями
const result = await uploadImage(file, 'dogs', {
  provider: 'cloudinary',  // или 'local'
  optimize: true
});
```

### UploadResult интерфейс

**Добавлены новые поля:**

```tsx
interface UploadResult {
  // ... существующие поля
  publicId?: string;    // NEW: Cloudinary public ID
  secureUrl?: string;   // NEW: HTTPS URL
  width?: number;       // NEW: Ширина изображения
  height?: number;      // NEW: Высота изображения
  format?: string;      // NEW: Формат (jpg, png, webp)
  bytes?: number;       // NEW: Размер в байтах
}
```

---

## 🎯 Основные функции

### 1. Загрузка в Cloudinary

```tsx
import { uploadToCloudinary } from '@/lib/uploadUtils';

const result = await uploadToCloudinary(file, 'dogs');
```

### 2. Локальная загрузка (fallback)

```tsx
import { uploadLocal } from '@/lib/uploadUtils';

const result = await uploadLocal(file, 'dogs');
```

### 3. Получение URL с трансформациями

```tsx
import { getCloudinaryUrl } from '@/lib/cloudinary';

// Thumbnail 150x150
const thumbUrl = getCloudinaryUrl(publicId, {
  width: 150,
  height: 150,
  crop: 'fill'
});

// Medium 800x600
const mediumUrl = getCloudinaryUrl(publicId, {
  width: 800,
  height: 600,
  format: 'webp'
});
```

### 4. Адаптивные размеры

```tsx
import { getResponsiveUrls } from '@/lib/cloudinary';

const urls = getResponsiveUrls(publicId);
// urls.thumbnail → 150x150
// urls.small → 400x300
// urls.medium → 800x600
// urls.large → 1200x900
// urls.full → оригинал
```

### 5. Удаление изображения

```tsx
import { deleteFromCloudinary } from '@/lib/cloudinary';

const deleted = await deleteFromCloudinary(publicId);
```

---

## 🗂️ Организация файлов

Cloudinary автоматически сохраняет файлы в папки:

```text
kennel/
  ├── dogs/       ← uploadToCloudinary(file, 'dogs')
  ├── puppies/    ← uploadToCloudinary(file, 'puppies')
  └── images/     ← uploadToCloudinary(file, 'images')
```

---

## 🧪 Тестирование

### 1. Проверка переменных окружения

```bash
# В PowerShell
$env:NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
# Должно вывести ваш cloud_name
```

### 2. Тестовая загрузка

```bash
npm run dev
# Откройте http://localhost:3000/admin
# Перейдите в раздел Dogs
# Загрузите изображение через DragDropZone
```

### 3. Проверка в Cloudinary Dashboard

1. Откройте <https://console.cloudinary.com/>
2. Media Library → Папка `kennel/dogs`
3. Проверьте загруженное изображение

---

## 🌟 Преимущества

| Функция | Локальная загрузка | Cloudinary |
|---------|-------------------|------------|
| CDN доставка | ❌ | ✅ |
| Автоматическая оптимизация | ❌ | ✅ (WebP/AVIF) |
| Трансформации на лету | ❌ | ✅ (resize, crop, filters) |
| Кэширование | ❌ | ✅ (edge caching) |
| Backup | ❌ | ✅ (автоматический) |
| Хранилище | Локальное | Cloud (25GB free) |
| Bandwidth | Unlimited | 25GB/месяц (free) |

---

## 📋 Checklist

### Обязательные шаги

- [x] Установить `cloudinary` и `next-cloudinary`
- [x] Создать файл `src/lib/cloudinary.ts`
- [x] Создать API endpoint `src/pages/api/upload-cloudinary.ts`
- [x] Обновить `src/lib/uploadUtils.ts`
- [ ] Создать аккаунт на Cloudinary
- [ ] Настроить `.env.local` с credentials
- [ ] Протестировать загрузку

### Опциональные улучшения

- [ ] Обновить компоненты для использования `publicId`
- [ ] Добавить адаптивные изображения (responsive URLs)
- [ ] Настроить автоматическое удаление старых изображений
- [ ] Интегрировать `next-cloudinary` компоненты

---

## 🐛 Troubleshooting

### Ошибка: "Missing required parameter - cloud_name"

**Решение:**

```bash
# Проверьте .env.local
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name

# Перезапустите dev сервер
npm run dev
```

### Ошибка: "Invalid API Key"

**Решение:**

```bash
# Проверьте CLOUDINARY_API_KEY и CLOUDINARY_API_SECRET в .env.local
# Убедитесь, что нет лишних пробелов
```

### Файл не загружается

**Проверьте:**

1. Размер файла < 10MB
2. Тип файла: image/jpeg, image/png, image/webp
3. Переменные окружения настроены
4. Console для ошибок (`F12` → Console)

---

## 📚 Дополнительная документация

- **CLOUDINARY_GUIDE.md** - Полная документация по интеграции
- **DRAG_DROP_GUIDE.md** - Документация по drag-and-drop
- [Cloudinary Docs](https://cloudinary.com/documentation)
- [Next Cloudinary](https://next.cloudinary.dev/)

---

## 🔄 Миграция существующих изображений

Если у вас уже есть локальные изображения:

### Вариант 1: Ручная миграция

1. Откройте Cloudinary Media Library
2. Upload → Выберите файлы
3. Укажите папку `kennel/dogs` (или другую)
4. Обновите URLs в базе данных

### Вариант 2: Программная миграция

```tsx
// Создайте скрипт миграции
import { uploadToCloudinary } from '@/lib/uploadUtils';
import fs from 'fs';

async function migrateImages() {
  const files = fs.readdirSync('./public/uploads/dogs');
  
  for (const file of files) {
    const buffer = fs.readFileSync(`./public/uploads/dogs/${file}`);
    const fileObj = new File([buffer], file);
    
    const result = await uploadToCloudinary(fileObj, 'dogs');
    console.log(`Migrated: ${file} → ${result.secureUrl}`);
  }
}
```

---

**Версия:** 1.0.0  
**Дата:** 13 октября 2025 г.  
**Статус:** ✅ Ready to Use

🌤️ **Настройте .env.local и начинайте использовать Cloudinary!**
