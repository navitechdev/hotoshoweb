# 🗄️ База данных для сайта питомника

## 📋 Содержание

1. [Обзор](#обзор)
2. [Установка](#установка)
3. [Настройка базы данных](#настройка-базы-данных)
4. [Схема базы данных](#схема-базы-данных)
5. [API Endpoints](#api-endpoints)
6. [Миграции](#миграции)
7. [Использование](#использование)
8. [Облачные решения](#облачные-решения)

---

## 🎯 Обзор

Создана полноценная база данных PostgreSQL для хранения всех данных сайта питомника:
- ✅ Информация о собаках
- ✅ Информация о щенках
- ✅ Изображения
- ✅ Текстовый контент
- ✅ Пользователи админ-панели

**Используемые технологии:**
- PostgreSQL - надёжная реляционная база данных
- Prisma ORM - современный ORM для TypeScript
- Next.js API Routes - RESTful API endpoints

---

## 🚀 Установка

### 1. Установлены зависимости

```bash
npm install prisma @prisma/client
```

✅ **Выполнено**

### 2. Инициализация Prisma

```bash
npx prisma init --datasource-provider postgresql
```

✅ **Выполнено**

Созданы файлы:
- `prisma/schema.prisma` - схема базы данных
- `.env` - конфигурация подключения

---

## ⚙️ Настройка базы данных

### Вариант 1: Локальная PostgreSQL

1. **Установите PostgreSQL**
   - Windows: https://www.postgresql.org/download/windows/
   - Mac: `brew install postgresql`
   - Linux: `sudo apt-get install postgresql`

2. **Создайте базу данных**
   ```bash
   psql -U postgres
   CREATE DATABASE kennel_db;
   \q
   ```

3. **Настройте .env файл**
   ```env
   DATABASE_URL="postgresql://postgres:ваш_пароль@localhost:5432/kennel_db?schema=public"
   ```

### Вариант 2: Облачная база данных (РЕКОМЕНДУЕТСЯ)

#### A) Supabase (Бесплатно)

1. Зайдите на https://supabase.com
2. Создайте новый проект
3. Скопируйте `DATABASE_URL` из настроек
4. Вставьте в `.env`:
   ```env
   DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres"
   ```

#### B) Railway (Бесплатно)

1. Зайдите на https://railway.app
2. Создайте PostgreSQL базу
3. Скопируйте connection string
4. Вставьте в `.env`

#### C) Neon (Бесплатно)

1. Зайдите на https://neon.tech
2. Создайте новый проект
3. Скопируйте connection string
4. Вставьте в `.env`

---

## 📊 Схема базы данных

### Таблица: `dogs` (Собаки)

| Поле | Тип | Описание |
|------|-----|----------|
| id | Int | Уникальный ID (автоинкремент) |
| name | String | Имя собаки |
| title | String | Титул/звание |
| image | Text | Base64 изображение |
| gender | String | Пол ('male' или 'female') |
| age | String | Возраст |
| createdAt | DateTime | Дата создания |
| updatedAt | DateTime | Дата обновления |

### Таблица: `puppies` (Щенки)

| Поле | Тип | Описание |
|------|-----|----------|
| id | Int | Уникальный ID (автоинкремент) |
| name | String | Кличка щенка |
| birthDate | String | Дата рождения |
| image | Text | Base64 изображение |
| gender | String | Пол ('male' или 'female') |
| price | String | Цена |
| available | Boolean | Доступность (по умолчанию true) |
| description | Text | Описание |
| createdAt | DateTime | Дата создания |
| updatedAt | DateTime | Дата обновления |

### Таблица: `images` (Изображения)

| Поле | Тип | Описание |
|------|-----|----------|
| id | String | Уникальный ID (CUID) |
| url | Text | URL или Base64 изображения |
| alt | String | Альтернативный текст |
| section | String | Секция сайта |
| createdAt | DateTime | Дата создания |
| updatedAt | DateTime | Дата обновления |

### Таблица: `text_contents` (Текстовый контент)

| Поле | Тип | Описание |
|------|-----|----------|
| id | String | Уникальный ID (CUID) |
| text | Text | Текстовый контент |
| section | String | Секция сайта |
| type | String | Тип ('heading', 'paragraph', 'description') |
| createdAt | DateTime | Дата создания |
| updatedAt | DateTime | Дата обновления |

### Таблица: `users` (Пользователи админки)

| Поле | Тип | Описание |
|------|-----|----------|
| id | String | Уникальный ID (CUID) |
| username | String | Имя пользователя (уникальное) |
| password | String | Хешированный пароль |
| role | String | Роль (по умолчанию 'admin') |
| createdAt | DateTime | Дата создания |
| updatedAt | DateTime | Дата обновления |

---

## 🔌 API Endpoints

### Собаки

**GET** `/api/dogs` - Получить всех собак
```typescript
Response: { success: true, data: Dog[] }
```

**POST** `/api/dogs` - Добавить собаку
```typescript
Body: { name, title, image, gender, age }
Response: { success: true, data: Dog }
```

**PUT** `/api/dogs` - Обновить собаку
```typescript
Body: { id, name, title, image, gender, age }
Response: { success: true, data: Dog }
```

**DELETE** `/api/dogs?id=123` - Удалить собаку
```typescript
Response: { success: true, message: 'Dog deleted' }
```

### Щенки

**GET** `/api/puppies` - Получить всех щенков
```typescript
Response: { success: true, data: Puppy[] }
```

**POST** `/api/puppies` - Добавить щенка
```typescript
Body: { name, birthDate, image, gender, price, available, description }
Response: { success: true, data: Puppy }
```

**PUT** `/api/puppies` - Обновить щенка
```typescript
Body: { id, name, birthDate, image, gender, price, available, description }
Response: { success: true, data: Puppy }
```

**DELETE** `/api/puppies?id=123` - Удалить щенка
```typescript
Response: { success: true, message: 'Puppy deleted' }
```

### Изображения

**GET** `/api/images` - Получить все изображения
**GET** `/api/images?section=hero` - Получить изображения секции
```typescript
Response: { success: true, data: Image[] }
```

**POST** `/api/images` - Добавить изображение
```typescript
Body: { url, alt, section }
Response: { success: true, data: Image }
```

**PUT** `/api/images` - Обновить изображение
```typescript
Body: { id, url, alt, section }
Response: { success: true, data: Image }
```

**DELETE** `/api/images?id=xxx` - Удалить изображение
```typescript
Response: { success: true, message: 'Image deleted' }
```

### Текстовый контент

**GET** `/api/texts` - Получить весь текст
**GET** `/api/texts?section=about` - Получить тексты секции
```typescript
Response: { success: true, data: TextContent[] }
```

**POST** `/api/texts` - Добавить текст
```typescript
Body: { text, section, type }
Response: { success: true, data: TextContent }
```

**PUT** `/api/texts` - Обновить текст
```typescript
Body: { id, text, section, type }
Response: { success: true, data: TextContent }
```

**DELETE** `/api/texts?id=xxx` - Удалить текст
```typescript
Response: { success: true, message: 'Text deleted' }
```

---

## 🔄 Миграции

### 1. Создать миграцию

После настройки `DATABASE_URL` в `.env`:

```bash
npx prisma migrate dev --name init
```

Эта команда:
- ✅ Создаст все таблицы в базе данных
- ✅ Создаст Prisma Client
- ✅ Сгенерирует типы TypeScript

### 2. Сгенерировать Prisma Client

Если нужно обновить клиент после изменений:

```bash
npx prisma generate
```

### 3. Просмотр базы данных

Prisma Studio - GUI для просмотра данных:

```bash
npx prisma studio
```

Откроется в браузере на `http://localhost:5555`

---

## 💻 Использование

### В компонентах React

```typescript
// Пример: Загрузка собак
const [dogs, setDogs] = useState([]);

useEffect(() => {
  fetch('/api/dogs')
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        setDogs(data.data);
      }
    });
}, []);
```

### В админ-панели

```typescript
// Добавление собаки
const handleAddDog = async (dogData) => {
  const response = await fetch('/api/dogs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dogData),
  });
  
  const result = await response.json();
  if (result.success) {
    console.log('Собака добавлена!', result.data);
  }
};

// Обновление собаки
const handleUpdateDog = async (id, updates) => {
  const response = await fetch('/api/dogs', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, ...updates }),
  });
  
  const result = await response.json();
  if (result.success) {
    console.log('Собака обновлена!', result.data);
  }
};

// Удаление собаки
const handleDeleteDog = async (id) => {
  const response = await fetch(`/api/dogs?id=${id}`, {
    method: 'DELETE',
  });
  
  const result = await response.json();
  if (result.success) {
    console.log('Собака удалена!');
  }
};
```

---

## ☁️ Облачные решения

### Рекомендация: Supabase

**Преимущества:**
- ✅ Бесплатный тариф (500 МБ БД)
- ✅ Автоматические бэкапы
- ✅ Встроенная аутентификация
- ✅ Realtime подписки
- ✅ Storage для файлов

**Настройка:**

1. Создайте проект на https://supabase.com
2. Скопируйте DATABASE_URL
3. Вставьте в `.env`
4. Запустите миграцию:
   ```bash
   npx prisma migrate deploy
   ```

### Альтернативы:

**Railway** - https://railway.app
- Простой деплой
- $5 бесплатно каждый месяц

**Neon** - https://neon.tech
- Serverless PostgreSQL
- Автоматическое масштабирование

**Vercel Postgres** - https://vercel.com/storage/postgres
- Интеграция с Vercel
- Автоматический деплой

---

## 🎯 Следующие шаги

1. **Настройте DATABASE_URL в .env**
2. **Запустите миграцию:** `npx prisma migrate dev --name init`
3. **Обновите админ-панель** для работы с API вместо LocalStorage
4. **Обновите хуки** useDogs и usePuppies для загрузки из API
5. **Добавьте аутентификацию** для защиты API endpoints

---

## ⚠️ Важно

- **Безопасность:** API endpoints пока не защищены. Добавьте middleware для проверки авторизации
- **Валидация:** Добавьте более строгую валидацию данных
- **Обработка ошибок:** Расширьте обработку ошибок в production
- **Оптимизация:** Добавьте кеширование для часто запрашиваемых данных

---

**Дата создания:** 9 октября 2025 г.  
**Статус:** ✅ База данных готова к использованию  
**Версия:** 3.0.0
