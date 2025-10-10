# Функция просмотра изображений в полном размере

## Описание

Реализована функциональность открытия фотографий собак и щенков в полноэкранном режиме при клике на изображение.

## Компоненты

### ImageModal (`src/components/ui/ImageModal.tsx`)

Модальное окно для просмотра изображений в полном размере.

**Возможности:**

- 🖼️ Отображение изображения на весь экран
- ✨ Плавная анимация появления/исчезновения
- ⌨️ Закрытие по клавише `ESC`
- 🖱️ Закрытие по клику вне изображения
- 🚫 Блокировка скролла страницы при открытом модальном окне
- ❌ Кнопка закрытия в правом верхнем углу
- 💡 Подсказка внизу экрана

**Props:**

```typescript
interface ImageModalProps {
  isOpen: boolean;      // Открыто ли модальное окно
  onClose: () => void;  // Функция закрытия
  imageUrl: string;     // URL изображения
  alt: string;          // Альтернативный текст
}
```

## Использование

### На странице Dogs (`src/pages/dogs.tsx`)

1. При наведении на фото собаки появляется подсказка "🔍 Нажмите для увеличения"
2. При клике на фото открывается модальное окно с изображением в полном размере
3. Модальное окно можно закрыть:
   - Кликом по затемненной области
   - Нажатием клавиши `ESC`
   - Кликом по кнопке ❌ в углу

### На странице Puppies (`src/pages/puppies.tsx`)

Аналогичная функциональность для фотографий щенков.

## Технические детали

### State Management

```typescript
const [modalImage, setModalImage] = useState<{ url: string; alt: string } | null>(null);

const handleImageClick = (imageUrl: string, name: string) => {
  setModalImage({ url: imageUrl, alt: name });
};

const closeModal = () => {
  setModalImage(null);
};
```

### Визуальные эффекты

- **Затемнение фона:** `bg-black bg-opacity-90`
- **Анимация появления:** Framer Motion с fade-in и scale эффектами
- **Hover эффект:** Полупрозрачное наложение с текстом-подсказкой
- **Максимальные размеры:** `max-w-7xl max-h-[90vh]`

### Accessibility

- ✅ Поддержка клавиатуры (ESC для закрытия)
- ✅ ARIA-метки на кнопках (`aria-label="Закрыть"`)
- ✅ Семантичная разметка
- ✅ Фокус-менеджмент (блокировка скролла)

## Стилизация

### Подсказка при наведении

```css
.group-hover:bg-opacity-20  /* Затемнение при наведении */
.opacity-0 group-hover:opacity-100  /* Появление текста */
```

### Курсор

```css
cursor-pointer  /* Указывает, что элемент кликабельный */
```

## Пример интеграции в новую страницу

```tsx
import { useState } from 'react';
import ImageModal from '../components/ui/ImageModal';

const MyPage = () => {
  const [modalImage, setModalImage] = useState<{ url: string; alt: string } | null>(null);

  return (
    <div>
      <img
        src="/my-image.jpg"
        alt="Описание"
        onClick={() => setModalImage({ url: '/my-image.jpg', alt: 'Описание' })}
        className="cursor-pointer"
      />

      <ImageModal
        isOpen={modalImage !== null}
        onClose={() => setModalImage(null)}
        imageUrl={modalImage?.url || ''}
        alt={modalImage?.alt || ''}
      />
    </div>
  );
};
```

## Зависимости

- `framer-motion` - для анимаций
- `react-icons/fa` - иконка закрытия (FaTimes)

## Браузерная совместимость

✅ Все современные браузеры
✅ Mobile-friendly (адаптивный дизайн)
✅ Touch events поддерживаются

## Возможные улучшения

- 🔄 Добавить стрелки для переключения между изображениями (галерея)
- 🔍 Добавить zoom функциональность
- 💾 Кнопка скачивания изображения
- 📱 Жесты свайпа на мобильных устройствах
- 🎨 Кастомизация анимаций через props
