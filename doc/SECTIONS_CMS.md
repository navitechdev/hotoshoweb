# Система управления секциями (CMS)

## Описание

Универсальная система управления контентом для всех страниц сайта через админ-панель.

## Возможности

### 1. Управление секциями на всех страницах
- **Home** (Главная) - hero, features, testimonials
- **About** (О питомнике) - hero, story, mission, team  
- **Breed** (О породе) - hero, characteristics, care tips
- **Contact** (Контакты) - hero, contact info

### 2. Типы секций

- `hero` - Главная секция с большим изображением и заголовком
- `feature` - Преимущества (карточки с иконками)
- `stat` - Статистика (цифры и подписи)
- `care-tip` - Советы по уходу
- `characteristic` - Характеристики породы
- `team-member` - Члены команды
- `contact-info` - Контактная информация

### 3. Поля секции

```typescript
interface Section {
  id: string;
  page: string;              // 'home' | 'about' | 'breed' | 'contact'
  sectionType: string;       // Тип секции
  title: string;             // Заголовок *
  subtitle?: string;         // Подзаголовок
  description?: string;      // Описание
  content?: string;          // JSON для сложных данных
  image?: string;            // Base64 изображение
  order: number;             // Порядок отображения
  createdAt?: string;
  updatedAt?: string;
}
```

## Использование

### В админ-панели

1. Откройте вкладку "Секции страниц"
2. Выберите страницу из выпадающего списка
3. Выберите тип секции (опционально)
4. Нажмите "Добавить секцию" для создания новой
5. Используйте кнопки редактирования для изменения
6. Меняйте порядок секций с помощью кнопок ▲ ▼

### API Endpoints

#### GET /api/sections
Получить все секции или секции конкретной страницы
```typescript
// Все секции
fetch('/api/sections')

// Секции одной страницы
fetch('/api/sections?page=home')
```

#### POST /api/sections
Создать новую секцию
```typescript
fetch('/api/sections', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    page: 'home',
    sectionType: 'hero',
    title: 'Заголовок',
    subtitle: 'Подзаголовок',
    description: 'Описание',
    image: 'base64...',
    order: 0
  })
})
```

#### PUT /api/sections
Обновить существующую секцию
```typescript
fetch('/api/sections', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    id: 'section_id',
    title: 'Новый заголовок',
    // ... другие поля
  })
})
```

#### DELETE /api/sections?id={id}
Удалить секцию
```typescript
fetch('/api/sections?id=section_id', {
  method: 'DELETE'
})
```

## Структура базы данных

```sql
CREATE TABLE "sections" (
  "id" TEXT PRIMARY KEY,
  "page" TEXT NOT NULL,
  "sectionType" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "subtitle" TEXT,
  "description" TEXT,
  "content" TEXT,
  "image" TEXT,
  "order" INTEGER DEFAULT 0,
  "createdAt" TIMESTAMP DEFAULT NOW(),
  "updatedAt" TIMESTAMP DEFAULT NOW()
);

CREATE INDEX "sections_page_idx" ON "sections"("page");
CREATE INDEX "sections_sectionType_idx" ON "sections"("sectionType");
CREATE INDEX "sections_order_idx" ON "sections"("order");
```

## Компоненты

### SectionEditor
Основной компонент для управления секциями
- Фильтрация по странице и типу
- Создание, редактирование, удаление
- Изменение порядка отображения
- Загрузка изображений

```tsx
import SectionEditor from '@/components/admin/SectionEditor';

<SectionEditor
  sections={sections}
  onUpdate={handleUpdateSections}
/>
```

## Примеры использования

### Пример 1: Hero секция для главной страницы
```json
{
  "page": "home",
  "sectionType": "hero",
  "title": "Хотошо - гордость Бурятии",
  "subtitle": "Сохранение и развитие аборигенной породы",
  "image": "data:image/jpeg;base64,...",
  "order": 0
}
```

### Пример 2: Feature карточка
```json
{
  "page": "home",
  "sectionType": "feature",
  "title": "Чистокровные щенки",
  "description": "Все наши собаки имеют документы РКФ",
  "content": "{\"icon\": \"FaPaw\"}",
  "order": 1
}
```

### Пример 3: Характеристика породы
```json
{
  "page": "breed",
  "sectionType": "characteristic",
  "title": "Рост",
  "description": "65-75 см (кобели), 60-70 см (суки)",
  "order": 1
}
```

## Миграция

Для добавления таблицы sections в базу данных:

```bash
npx prisma migrate dev --name add_sections_table
```

## Заполнение данных

Запустите seed скрипт для добавления примеров секций:

```bash
npx tsx prisma/seed.ts
```

## Интеграция на страницах

На страницах сайта можно получить секции через API и отобразить их:

```tsx
const [sections, setSections] = useState<Section[]>([]);

useEffect(() => {
  fetch('/api/sections?page=home')
    .then(res => res.json())
    .then(data => setSections(data.data));
}, []);

// Отображение hero секции
const heroSection = sections.find(s => s.sectionType === 'hero');

// Отображение features
const features = sections
  .filter(s => s.sectionType === 'feature')
  .sort((a, b) => a.order - b.order);
```

## Безопасность

- ✅ Требуется авторизация для изменения секций
- ✅ Валидация данных на сервере
- ✅ Безопасное хранение изображений в base64
- ✅ Защита от SQL инъекций через Prisma ORM

## Преимущества

1. **Полный контроль** - управление всем контентом сайта из админ-панели
2. **Гибкость** - поддержка любых типов секций
3. **Удобство** - интуитивный интерфейс редактирования
4. **Расширяемость** - легко добавить новые типы секций
5. **Типизация** - TypeScript для безопасности типов

## Планы развития

- [ ] Визуальный редактор с drag & drop
- [ ] Предпросмотр изменений
- [ ] История изменений
- [ ] Мультиязычность секций
- [ ] Шаблоны для быстрого создания
- [ ] Экспорт/импорт секций
