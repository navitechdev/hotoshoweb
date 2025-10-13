# 🌤️ Cloudinary Integration Guide

## ✅ Статус: РЕАЛИЗОВАНО

Интеграция с Cloudinary для профессионального управления изображениями с CDN, автоматической оптимизацией и трансформациями.

---

## 📦 Установленные пакеты

```bash
npm install cloudinary next-cloudinary
```

### Зависимости

- **cloudinary** (^2.x) - официальный Node.js SDK
- **next-cloudinary** (^6.x) - Next.js интеграция

---

## 🔧 Настройка

### 1. Создание аккаунта Cloudinary

1. Перейдите на https://cloudinary.com/users/register/free
2. Зарегистрируйтесь (бесплатный план: 25GB хранилища, 25GB bandwidth)
3. Получите credentials из Dashboard

### 2. Переменные окружения

Создайте файл `.env.local`:

```bash
# Public - используется в клиентском коде
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name

# Private - только для server-side
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Optional - для unsigned uploads
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
```

**Где найти credentials:**
- Dashboard → Settings → Product Environment Credentials
- Cloud Name: видно в URL (например: `https://console.cloudinary.com/console/c-abc123`)
- API Key & Secret: в разделе API Keys

### 3. Пример `.env.local`

```bash
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=mykennel-prod
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=abcdef1234567890ABCDEF
```

---

## 📁 Структура файлов

```
src/
  lib/
    cloudinary.ts          # ✅ Cloudinary SDK конфигурация и утилиты
    uploadUtils.ts         # ✅ Обновлено с поддержкой Cloudinary
  pages/
    api/
      upload-cloudinary.ts # ✅ API endpoint для загрузки в Cloudinary
      upload.ts            # ⚠️ Старый endpoint (локальная загрузка)
```

---

## 💻 Использование

### Базовая загрузка

```tsx
import { uploadToCloudinary } from '@/lib/uploadUtils';

const handleUpload = async (file: File) => {
  const result = await uploadToCloudinary(file, 'dogs');
  
  if (result.success) {
    console.log('URL:', result.secureUrl);
    console.log('Public ID:', result.publicId);
    console.log('Размер:', result.bytes);
  } else {
    console.error('Ошибка:', result.error);
  }
};
```

### Загрузка с опциями

```tsx
import { uploadImage } from '@/lib/uploadUtils';

const result = await uploadImage(file, 'puppies', {
  provider: 'cloudinary',
  optimize: true,
  maxWidth: 1920,
  maxHeight: 1080,
  quality: 0.85
});
```

### Локальная загрузка (fallback)

```tsx
import { uploadLocal } from '@/lib/uploadUtils';

const result = await uploadLocal(file, 'images');
```

---

## 🎨 Cloudinary функции

### 1. Автоматическая оптимизация

Cloudinary автоматически:
- ✅ Конвертирует в WebP/AVIF (современные форматы)
- ✅ Подбирает оптимальное качество (`q_auto`)
- ✅ Масштабирует до максимальных размеров
- ✅ Удаляет метаданные (EXIF)

### 2. Трансформации на лету

```tsx
import { getCloudinaryUrl } from '@/lib/cloudinary';

// Thumbnail 150x150
const thumbnailUrl = getCloudinaryUrl(publicId, {
  width: 150,
  height: 150,
  crop: 'fill'
});

// Responsive изображение 800x600
const mediumUrl = getCloudinaryUrl(publicId, {
  width: 800,
  height: 600,
  crop: 'fit',
  format: 'webp',
  quality: 'auto'
});
```

### 3. Адаптивные размеры

```tsx
import { getResponsiveUrls } from '@/lib/cloudinary';

const urls = getResponsiveUrls(publicId);

console.log(urls.thumbnail); // 150x150
console.log(urls.small);     // 400x300
console.log(urls.medium);    // 800x600
console.log(urls.large);     // 1200x900
console.log(urls.full);      // Оригинальный размер, высокое качество
```

### 4. Удаление изображений

```tsx
import { deleteFromCloudinary } from '@/lib/cloudinary';

const deleted = await deleteFromCloudinary(publicId);
if (deleted) {
  console.log('Изображение удалено');
}
```

---

## 🗂️ Организация в папки

Cloudinary автоматически организует файлы по типам:

```
kennel/
  ├── dogs/          # Изображения собак
  ├── puppies/       # Изображения щенков
  ├── images/        # Общие изображения
  ├── team/          # Фото команды
  └── hero/          # Hero изображения
```

Структура задаётся в `cloudinary.ts`:

```tsx
const uploadOptions = {
  folder: `kennel/${type}`,  // type = 'dogs' | 'puppies' | 'images'
  // ...
};
```

---

## 🔄 Миграция с локальной загрузки

### До (локальная загрузка)

```tsx
import { uploadImage } from '@/lib/uploadUtils';

const result = await uploadImage(file, 'dogs');
// Файл сохраняется в /public/uploads/dogs/
```

### После (Cloudinary)

```tsx
import { uploadToCloudinary } from '@/lib/uploadUtils';

const result = await uploadToCloudinary(file, 'dogs');
// Файл сохраняется в Cloudinary → kennel/dogs/
```

### Обратная совместимость

Старая функция `uploadImage` теперь поддерживает оба провайдера:

```tsx
// Cloudinary (по умолчанию)
await uploadImage(file, 'dogs', { provider: 'cloudinary' });

// Локальная загрузка (если нужна)
await uploadImage(file, 'dogs', { provider: 'local' });
```

---

## 📊 Результат загрузки

### UploadResult интерфейс

```tsx
interface UploadResult {
  success: boolean;
  url?: string;          // HTTP URL
  secureUrl?: string;    // HTTPS URL (используйте этот!)
  publicId?: string;     // Cloudinary public ID (для трансформаций)
  filename?: string;     // Исходное имя файла
  width?: number;        // Ширина изображения
  height?: number;       // Высота изображения
  format?: string;       // Формат (jpg, png, webp)
  bytes?: number;        // Размер в байтах
  error?: string;        // Сообщение об ошибке
}
```

### Пример успешной загрузки

```json
{
  "success": true,
  "secureUrl": "https://res.cloudinary.com/mykennel/image/upload/v1234/kennel/dogs/abc123.jpg",
  "publicId": "kennel/dogs/abc123",
  "url": "http://res.cloudinary.com/mykennel/image/upload/v1234/kennel/dogs/abc123.jpg",
  "width": 1920,
  "height": 1080,
  "format": "jpg",
  "bytes": 245678
}
```

---

## 🎯 API Endpoints

### POST /api/upload-cloudinary

Загрузка файла в Cloudinary.

**Query параметры:**
- `type` - тип изображения (`dogs`, `puppies`, `images`)

**Request (multipart/form-data):**
```
file: <File>
```

**Response:**
```json
{
  "success": true,
  "url": "http://...",
  "secureUrl": "https://...",
  "publicId": "kennel/dogs/abc123",
  "width": 1920,
  "height": 1080,
  "format": "jpg",
  "bytes": 245678
}
```

**Пример использования:**

```tsx
const formData = new FormData();
formData.append('file', file);

const response = await fetch('/api/upload-cloudinary?type=dogs', {
  method: 'POST',
  body: formData
});

const result = await response.json();
```

---

## ⚙️ Конфигурация трансформаций

### Настройки по умолчанию (cloudinary.ts)

```tsx
transformation: [
  { width: 1920, height: 1080, crop: 'limit' },  // Максимальный размер
  { quality: 'auto:good' },                      // Автоматическое качество
  { fetch_format: 'auto' }                       // Автоматический формат (WebP/AVIF)
]
```

### Кастомизация

```tsx
await uploadToCloudinary(file, 'dogs', {
  transformation: [
    { width: 1200, height: 800, crop: 'fill' },
    { quality: 90 },
    { effect: 'sharpen' }
  ]
});
```

---

## 🧪 Тестирование

### 1. Загрузка файла

```bash
# Запустите dev сервер
npm run dev

# Откройте админ панель
http://localhost:3000/admin

# Перейдите в раздел Dogs/Puppies/Images
# Перетащите изображение на DragDropZone
# Проверьте загрузку
```

### 2. Проверка в Cloudinary Dashboard

1. Откройте https://console.cloudinary.com/
2. Перейдите в Media Library
3. Найдите папку `kennel/dogs` (или другую)
4. Проверьте загруженное изображение

### 3. Тестирование трансформаций

```tsx
import { getCloudinaryUrl } from '@/lib/cloudinary';

// Получите publicId из результата загрузки
const publicId = "kennel/dogs/abc123";

// Тестируйте разные размеры
console.log(getCloudinaryUrl(publicId, { width: 200, height: 200 }));
console.log(getCloudinaryUrl(publicId, { width: 800, format: 'webp' }));
```

---

## 🌟 Преимущества Cloudinary

### Performance

- ✅ **CDN**: Глобальная доставка контента
- ✅ **Кэширование**: Автоматическое кэширование на edge серверах
- ✅ **WebP/AVIF**: Современные форматы (до 80% меньше размер)
- ✅ **Lazy loading**: Встроенная поддержка

### Функциональность

- ✅ **Трансформации**: Resize, crop, rotate, filters
- ✅ **Адаптивные изображения**: Разные размеры для разных устройств
- ✅ **Видео**: Поддержка видео (опционально)
- ✅ **AI**: Автоматическая оптимизация, улучшение качества

### Управление

- ✅ **Media Library**: Удобный интерфейс управления
- ✅ **API**: Полноценное REST/GraphQL API
- ✅ **Аналитика**: Статистика использования
- ✅ **Backup**: Автоматические резервные копии

---

## 💰 Бесплатный план

Cloudinary Free Tier включает:

- 25 GB хранилища
- 25 GB bandwidth/месяц
- Unlimited трансформаций
- До 25,000 изображений
- CDN доставка

**Этого достаточно для:**
- ~1000-2000 изображений собак/щенков
- ~10,000 просмотров страниц в месяц
- Небольшого/среднего питомника

---

## 🔒 Безопасность

### Подписанные URLs

Cloudinary автоматически генерирует подписанные URLs:

```
https://res.cloudinary.com/cloud/image/upload/v1234/s--signature--/folder/image.jpg
```

### Ограничения upload

В `upload-cloudinary.ts` настроены:

```tsx
maxFileSize: 10 * 1024 * 1024,  // 10MB
```

### Приватные изображения (опционально)

```tsx
uploadToCloudinary(file, 'dogs', {
  type: 'private',  // Только с подписанными URLs
  resource_type: 'image'
});
```

---

## 🛠️ Отладка

### Проверка конфигурации

```tsx
// В server-side коде (API route)
import { cloudinary } from '@/lib/cloudinary';

console.log('Cloud name:', cloudinary.config().cloud_name);
console.log('API key:', cloudinary.config().api_key);
// НЕ логируйте API secret!
```

### Проверка переменных окружения

```bash
# В terminal
echo $NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
# Должно вывести ваш cloud_name
```

### Логирование результатов

```tsx
const result = await uploadToCloudinary(file, 'dogs');
console.log('Upload result:', JSON.stringify(result, null, 2));
```

---

## 📚 Дополнительные ресурсы

### Документация

- [Cloudinary Node.js SDK](https://cloudinary.com/documentation/node_integration)
- [Next.js Integration](https://next.cloudinary.dev/)
- [Upload API](https://cloudinary.com/documentation/image_upload_api_reference)
- [Transformation Reference](https://cloudinary.com/documentation/transformation_reference)

### Примеры

- [Next Cloudinary Examples](https://github.com/cloudinary-community/next-cloudinary)
- [Cloudinary Labs](https://github.com/cloudinary-labs)

---

## 🔮 Следующие шаги

### Опциональные улучшения

1. **Unsigned uploads** (из браузера напрямую):
   ```tsx
   // Создайте upload preset в Cloudinary Dashboard
   // Используйте next-cloudinary компоненты
   import { CldUploadWidget } from 'next-cloudinary';
   ```

2. **Next Image оптимизация**:
   ```tsx
   import { CldImage } from 'next-cloudinary';
   
   <CldImage
     src={publicId}
     width={800}
     height={600}
     alt="Dog"
   />
   ```

3. **Batch uploads** (множественная загрузка):
   ```tsx
   const results = await Promise.all(
     files.map(file => uploadToCloudinary(file, 'dogs'))
   );
   ```

4. **Image effects** (эффекты):
   ```tsx
   getCloudinaryUrl(publicId, {
     effect: 'sharpen',
     // или 'blur', 'sepia', 'grayscale'
   });
   ```

---

**Версия:** 1.0.0  
**Дата:** 13 октября 2025 г.  
**Автор:** GitHub Copilot  
**Статус:** ✅ Production Ready

🌤️ **Cloudinary integration готова к использованию!**
