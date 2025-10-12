# 📁 Система загрузки файлов

Эта документация описывает новую систему загрузки изображений, которая заменяет устаревший метод хранения Base64 в базе данных.

## 🎯 Что изменилось

### Старая система (Base64)
- ❌ Изображения хранились как Base64 строки в БД
- ❌ Размер БД увеличивался на 37% от размера изображений
- ❌ Медленные запросы к БД
- ❌ Невозможно использовать Next.js Image оптимизацию
- ❌ Большой размер JSON ответов API

### Новая система (Файлы)
- ✅ Изображения хранятся как файлы в `public/uploads/`
- ✅ В БД хранятся только пути к файлам (например `/uploads/dogs/dog1.jpg`)
- ✅ Быстрые запросы к БД
- ✅ Полная поддержка Next.js Image оптимизации
- ✅ Маленькие JSON ответы
- ✅ Автоматическая оптимизация при загрузке

## 📂 Структура директорий

```
public/
└── uploads/
    ├── dogs/           # Фотографии собак
    ├── puppies/        # Фотографии щенков
    └── images/         # Общие изображения (секции, команда и т.д.)
```

## 🔧 API Endpoint

### POST `/api/upload`

**Аутентификация:** Требуется (проверка сессии)

**Content-Type:** `multipart/form-data`

**Параметры:**
- `file` (File) - файл изображения
- `type` (string) - тип: `'dogs'` | `'puppies'` | `'images'`

**Ограничения:**
- Максимальный размер файла: **10 MB**
- Разрешенные форматы: **JPEG, JPG, PNG, WebP, GIF**

**Ответ при успехе:**
```json
{
  "success": true,
  "url": "/uploads/dogs/charlie-1234567890-abc123.jpg",
  "filename": "charlie-1234567890-abc123.jpg",
  "size": 245678,
  "type": "dogs"
}
```

**Ответ при ошибке:**
```json
{
  "success": false,
  "error": "File size exceeds maximum of 10MB"
}
```

## 🛠️ Утилиты для клиента

Файл: `src/lib/uploadUtils.ts`

### `uploadImage(file, type)`

Загружает изображение на сервер с валидацией.

```typescript
import { uploadImage, optimizeImage } from '@/lib/uploadUtils';

// Базовая загрузка
const result = await uploadImage(file, 'dogs');
if (result.success) {
  console.log('URL:', result.url);
}

// С оптимизацией перед загрузкой
const optimized = await optimizeImage(file, 1920, 1080, 0.8);
const result = await uploadImage(optimized, 'dogs');
```

**Параметры:**
- `file: File` - файл для загрузки
- `type: 'dogs' | 'puppies' | 'images'` - тип изображения

**Возвращает:**
```typescript
{
  success: boolean;
  url?: string;
  filename?: string;
  size?: number;
  type?: string;
  error?: string;
}
```

**Валидация:**
- ✅ Размер файла ≤ 10 MB
- ✅ Тип файла: jpeg, jpg, png, webp, gif

### `optimizeImage(file, maxWidth, maxHeight, quality)`

Оптимизирует изображение на клиенте перед загрузкой.

```typescript
const optimized = await optimizeImage(file, 1920, 1080, 0.8);
```

**Параметры:**
- `file: File` - исходный файл
- `maxWidth: number` - максимальная ширина (по умолчанию 1920)
- `maxHeight: number` - максимальная высота (по умолчанию 1080)
- `quality: number` - качество 0-1 (по умолчанию 0.8)

**Особенности:**
- Сохраняет пропорции изображения
- Использует Canvas API
- Работает только в браузере

### `base64ToFile(base64, filename)`

Конвертирует Base64 строку в File объект.

```typescript
const file = base64ToFile('data:image/jpeg;base64,...', 'dog.jpg');
```

### `isBase64Image(str)`

Проверяет, является ли строка Base64 изображением.

```typescript
if (isBase64Image(imageString)) {
  // Это Base64
} else {
  // Это путь к файлу
}
```

## 💡 Примеры использования

### В компоненте администратора

```typescript
import { useState } from 'react';
import { uploadImage, optimizeImage } from '@/lib/uploadUtils';
import { FaSpinner } from 'react-icons/fa';

function DogEditor() {
  const [uploading, setUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState('');

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      // Оптимизируем перед загрузкой
      const optimized = await optimizeImage(file, 1920, 1080, 0.8);
      
      // Загружаем на сервер
      const result = await uploadImage(optimized, 'dogs');
      
      if (result.success && result.url) {
        setImageUrl(result.url);
        alert('Изображение загружено!');
      } else {
        alert(`Ошибка: ${result.error}`);
      }
    } catch (error) {
      alert('Не удалось загрузить изображение');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <input 
        type="file" 
        onChange={handleImageUpload}
        disabled={uploading}
        accept="image/*"
      />
      {uploading && (
        <div className="flex items-center gap-2">
          <FaSpinner className="animate-spin" />
          <span>Загрузка...</span>
        </div>
      )}
      {imageUrl && <img src={imageUrl} alt="Preview" />}
    </div>
  );
}
```

### Миграция из Base64

Если у вас есть изображение в Base64 и вы хотите его загрузить:

```typescript
import { base64ToFile, uploadImage } from '@/lib/uploadUtils';

// Конвертируем Base64 в File
const file = base64ToFile(base64String, 'dog.jpg');

// Загружаем как обычный файл
const result = await uploadImage(file, 'dogs');
```

## 🔄 Миграция существующих данных

Для миграции существующих Base64 изображений в файлы используйте скрипт:

```bash
npx ts-node scripts/migrate-base64-to-files.ts
```

**Что делает скрипт:**
1. ✅ Находит все записи с Base64 изображениями в БД
2. ✅ Конвертирует Base64 в файлы
3. ✅ Сохраняет файлы в `public/uploads/{type}/`
4. ✅ Обновляет БД с новыми путями
5. ✅ Пропускает уже мигрированные записи
6. ✅ Показывает детальную статистику

**Безопасность:**
- Автоматически пропускает уже мигрированные изображения
- Можно запускать несколько раз
- Логирование каждого шага

## 🔒 Безопасность

### Проверка аутентификации

API endpoint `/api/upload` проверяет сессию пользователя:

```typescript
import { isAuthenticated } from '@/lib/auth';

if (!isAuthenticated(req)) {
  return res.status(401).json({ 
    success: false, 
    error: 'Unauthorized' 
  });
}
```

### Валидация файлов

- ✅ Проверка размера (макс. 10 MB)
- ✅ Проверка MIME типа
- ✅ Проверка расширения файла
- ✅ Sanitization имени файла

### Генерация уникальных имен

Файлы сохраняются с уникальными именами:

```
{cleanName}-{timestamp}-{random}.{ext}

Пример: charlie-1703856000000-a7b3c9.jpg
```

## 📊 Оптимизация производительности

### Автоматическая оптимизация

При использовании `optimizeImage()`:
- Изображения сжимаются до разумных размеров (1920x1080 по умолчанию)
- Качество снижается до 80% (визуально незаметно)
- Средняя экономия: **70-90%** размера файла

### Next.js Image оптимизация

Поскольку теперь изображения - это файлы, работает Next.js `<Image>`:

```typescript
import Image from 'next/image';

<Image 
  src={dog.image}  // "/uploads/dogs/charlie-123.jpg"
  alt={dog.name}
  width={800}
  height={600}
  loading="lazy"
  placeholder="blur"
/>
```

**Преимущества:**
- ✅ Автоматическое создание WebP/AVIF версий
- ✅ Responsive изображения
- ✅ Lazy loading
- ✅ Blur placeholder
- ✅ CDN кеширование

## ⚠️ Важные замечания

### .gitignore

Загруженные файлы **НЕ должны** быть в git:

```gitignore
# Uploaded files
public/uploads/*
!public/uploads/.gitkeep
!public/uploads/dogs/.gitkeep
!public/uploads/puppies/.gitkeep
!public/uploads/images/.gitkeep
```

### Deployment на Netlify/Vercel

⚠️ **Проблема:** Файлы в `public/uploads/` **исчезнут** после каждого деплоя, т.к. файловая система **эфемерна** (временная).

**Решения:**

1. **Рекомендуется:** Использовать облачное хранилище
   - AWS S3
   - Cloudinary
   - Vercel Blob Storage
   - Uploadthing

2. **Для разработки:** Текущая система работает отлично

3. **Для production:** Миграция на облачное хранилище

### Обратная совместимость

Во время переходного периода API поддерживает оба формата:

```typescript
// Проверяем формат изображения
if (dog.image.startsWith('data:image/')) {
  // Это Base64 - старый формат
} else if (dog.image.startsWith('/uploads/')) {
  // Это файл - новый формат
}
```

## 📚 Дополнительные ресурсы

- [Next.js Image Optimization](https://nextjs.org/docs/pages/building-your-application/optimizing/images)
- [Formidable Documentation](https://github.com/node-formidable/formidable)
- [MDN: Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [MDN: FormData](https://developer.mozilla.org/en-US/docs/Web/API/FormData)

## 🐛 Troubleshooting

### Ошибка: "File size exceeds maximum"
- Убедитесь, что файл ≤ 10 MB
- Используйте `optimizeImage()` перед загрузкой

### Ошибка: "Invalid file type"
- Проверьте, что файл - это изображение (jpeg, png, webp, gif)
- Убедитесь, что MIME тип корректный

### Изображение не отображается
- Проверьте путь в БД (должен начинаться с `/uploads/`)
- Убедитесь, что файл существует в `public/uploads/`
- Проверьте права доступа к директории

### Миграция не работает
- Убедитесь, что БД доступна
- Проверьте, что есть права на запись в `public/uploads/`
- Запустите с `--verbose` для детальных логов

## ✅ Чеклист миграции

- [x] Создана структура директорий `public/uploads/`
- [x] Установлен пакет `formidable`
- [x] Создан API endpoint `/api/upload`
- [x] Созданы утилиты в `uploadUtils.ts`
- [x] Обновлен `DogEditorNew.tsx`
- [x] Обновлен `SectionEditor.tsx`
- [x] Создан скрипт миграции
- [x] Обновлен `.gitignore`
- [x] Созданы `.gitkeep` файлы
- [ ] Обновлены остальные админ компоненты
- [ ] Запущена миграция существующих данных
- [ ] Протестирована загрузка через админ-панель
- [ ] Протестировано отображение на фронтенде
- [ ] Обновлена документация по деплою

---

**Дата создания:** ${new Date().toLocaleDateString('ru-RU')}  
**Версия:** 1.0.0
