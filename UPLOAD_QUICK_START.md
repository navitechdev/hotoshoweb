# 🚀 Быстрый старт: Загрузка файлов

## 📋 Для использования системы загрузки

### 1️⃣ В компоненте администратора

```typescript
import { useState } from 'react';
import { uploadImage, optimizeImage } from '@/lib/uploadUtils';
import { FaSpinner } from 'react-icons/fa';

function MyEditor() {
  const [uploading, setUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState('');

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      // Оптимизация + загрузка
      const optimized = await optimizeImage(file, 1920, 1080, 0.8);
      const result = await uploadImage(optimized, 'dogs'); // или 'puppies', 'images'
      
      if (result.success) {
        setImageUrl(result.url);
      } else {
        alert(result.error);
      }
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      <input 
        type="file" 
        onChange={handleImageUpload}
        disabled={uploading}
        accept="image/*"
      />
      {uploading && <FaSpinner className="animate-spin" />}
      {imageUrl && <img src={imageUrl} alt="Preview" />}
    </>
  );
}
```

### 2️⃣ Миграция существующих Base64 изображений

```bash
npx ts-node scripts/migrate-base64-to-files.ts
```

## ✅ Что уже готово

- ✅ API endpoint: `/api/upload`
- ✅ Утилиты: `uploadUtils.ts`
- ✅ Компоненты обновлены:
  - `DogEditorNew.tsx`
  - `SectionEditor.tsx`
- ✅ Скрипт миграции готов
- ✅ Структура директорий создана

## 📁 Куда сохраняются файлы

```
public/uploads/
├── dogs/       - Фотографии собак
├── puppies/    - Фотографии щенков
└── images/     - Общие изображения
```

## 🔧 Параметры

### Типы загрузки
- `'dogs'` - для собак
- `'puppies'` - для щенков
- `'images'` - для остальных изображений

### Ограничения
- Максимальный размер: **10 MB**
- Форматы: **JPEG, PNG, WebP, GIF**

### Оптимизация (по умолчанию)
- Размер: **1920x1080 px**
- Качество: **80%**
- Экономия: **70-90%** размера

## ⚠️ Важно

1. Загруженные файлы **НЕ** в git (см. `.gitignore`)
2. Для production нужно облачное хранилище (S3, Cloudinary)
3. Netlify/Vercel имеют эфемерную файловую систему

## 📚 Полная документация

См. `FILE_UPLOAD_SYSTEM.md` для подробностей.
