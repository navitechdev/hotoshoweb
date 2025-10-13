# 🎯 Быстрая шпаргалка: Новая система загрузки файлов

## ✅ Обновленные компоненты

- **DogEditorNew.tsx** - управление собаками (тип: `'dogs'`)
- **PuppyEditor.tsx** - управление щенками (тип: `'puppies'`)
- **SectionEditor.tsx** - управление секциями (тип: `'images'`)
- **ImageEditor.tsx** - управление изображениями (тип: `'images'`)

Все используют единую схему UX с toast-уведомлениями, превью и прогресс-индикаторами.

---

## Для пользователя (Admin Panel)

### Загрузка изображения:

1. **Нажмите "Выбрать файл"**
2. **Увидите предпросмотр** - проверьте, то ли изображение выбрали
3. **Нажмите "Загрузить"** или **"Отмена"**
4. **Ждите уведомления:**
   - "Оптимизация изображения..." ⏳
   - "Загрузка на сервер..." ⏳
   - "Изображение загружено (XX KB)" ✅

### Что изменилось:

✅ **Предпросмотр** - видите, что загружаете  
✅ **Toast-уведомления** - вместо старых всплывающих окон  
✅ **Прогресс** - знаете, что происходит на каждом этапе  
✅ **Валидация** - сразу видите ошибки (тип файла, размер)  

---

## Для разработчика

### Импорты в компонент:

```typescript
import toast from 'react-hot-toast';
import { uploadImage, optimizeImage } from '@/lib/uploadUtils';
import { FaImage, FaSpinner, FaTimes } from 'react-icons/fa';
```

### Состояния:

```typescript
const [uploading, setUploading] = useState(false);
const [imagePreview, setImagePreview] = useState<string | null>(null);
const [selectedFile, setSelectedFile] = useState<File | null>(null);
const [isEditMode, setIsEditMode] = useState(false); // для компонентов с редактированием
```

### Обработчики:

```typescript
// 1. Выбор файла
const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  // Валидация
  if (!file.type.startsWith('image/')) {
    toast.error('Пожалуйста, выберите изображение');
    return;
  }
  if (file.size > 10 * 1024 * 1024) {
    toast.error('Размер файла не должен превышать 10MB');
    return;
  }

  // Предпросмотр
  const reader = new FileReader();
  reader.onloadend = () => {
    setImagePreview(reader.result as string);
    setSelectedFile(file);
  };
  reader.readAsDataURL(file);
};

// 2. Загрузка
const handleImageUpload = async () => {
  if (!selectedFile) return;

  const toastId = toast.loading('Оптимизация изображения...');
  setUploading(true);

  try {
    const optimizedFile = await optimizeImage(selectedFile, 1920, 1080, 0.8);
    toast.loading('Загрузка на сервер...', { id: toastId });
    
    const result = await uploadImage(optimizedFile, 'dogs'); // или 'puppies', 'images'
    
    if (result.success && result.url) {
      const sizeKB = result.size ? (result.size / 1024).toFixed(2) : '?';
      // Обновите state с result.url
      toast.success(`Изображение загружено (${sizeKB} KB)`, { id: toastId });
      setImagePreview(null);
      setSelectedFile(null);
    } else {
      toast.error(result.error || 'Ошибка загрузки', { id: toastId });
    }
  } catch (error) {
    toast.error('Не удалось загрузить изображение', { id: toastId });
  } finally {
    setUploading(false);
  }
};

// 3. Отмена
const handleCancelUpload = () => {
  setImagePreview(null);
  setSelectedFile(null);
};
```

### JSX:

```tsx
{/* Предпросмотр */}
{imagePreview && (
  <div className="mb-3 p-4 bg-gray-50 rounded-lg border-2 border-dashed border-blue-300">
    <div className="flex items-start gap-4">
      <img src={imagePreview} alt="Preview" className="w-32 h-32 object-cover rounded-lg shadow-md" />
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-700 mb-2">Предпросмотр</p>
        <p className="text-xs text-gray-500 mb-3">
          {selectedFile?.name} ({(selectedFile!.size / 1024).toFixed(2)} KB)
        </p>
        <div className="flex gap-2">
          <button onClick={handleImageUpload} disabled={uploading}>
            {uploading ? <><FaSpinner className="animate-spin" /> Загрузка...</> : <><FaImage /> Загрузить</>}
          </button>
          <button onClick={handleCancelUpload} disabled={uploading}>
            <FaTimes /> Отмена
          </button>
        </div>
      </div>
    </div>
  </div>
)}

{/* Input */}
<input
  type="file"
  accept="image/*"
  onChange={handleFileSelect}
  disabled={uploading}
/>
```

---

## Toast-уведомления (примеры):

```typescript
// Успех
toast.success('Собака успешно добавлена');

// Ошибка
toast.error('Не удалось загрузить изображение');

// Прогресс
const toastId = toast.loading('Обработка...');
// ... операция
toast.success('Готово!', { id: toastId });
// или
toast.error('Ошибка!', { id: toastId });
```

---

## Типы загрузки:

```typescript
uploadImage(file, 'dogs')     // → /uploads/dogs/
uploadImage(file, 'puppies')  // → /uploads/puppies/
uploadImage(file, 'images')   // → /uploads/images/
```

---

## Проверьте себя:

- ✅ Добавили импорты?
- ✅ Создали состояния (uploading, imagePreview, selectedFile)?
- ✅ Написали handleFileSelect?
- ✅ Написали handleImageUpload?
- ✅ Написали handleCancelUpload?
- ✅ Добавили JSX для предпросмотра?
- ✅ Заменили alert() на toast?

---

**Готово!** Теперь у вас современная система загрузки файлов. 🚀
