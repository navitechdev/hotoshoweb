# 🚀 Быстрый старт: База данных

## 📝 Что создано

✅ **PostgreSQL база данных** с 5 таблицами:

- `dogs` - информация о собаках
- `puppies` - информация о щенках
- `images` - изображения
- `text_contents` - текстовый контент
- `users` - пользователи админки

✅ **API Endpoints** для всех операций:

- `/api/dogs` - CRUD для собак
- `/api/puppies` - CRUD для щенков
- `/api/images` - CRUD для изображений
- `/api/texts` - CRUD для текстов

✅ **Prisma ORM** для работы с БД

---

## ⚡ Быстрая настройка (5 минут)

### Шаг 1: Создайте бесплатную БД на Supabase

1. Откройте <https://supabase.com>
2. Нажмите **"Start your project"**
3. Создайте аккаунт (через GitHub)
4. Создайте новый проект:
   - Name: `kennel-db`
   - Database Password: придумайте пароль
   - Region: выберите ближайший
5. Дождитесь создания (1-2 минуты)

### Шаг 2: Скопируйте connection string

1. В Supabase перейдите: **Settings → Database**
2. Найдите раздел **"Connection string"**
3. Выберите **"URI"**
4. Скопируйте строку подключения

### Шаг 3: Настройте .env

Откройте файл `.env` и замените:

```env
DATABASE_URL="ваша_строка_подключения_из_supabase"
```

Пример:

```env
DATABASE_URL="postgresql://postgres.xxxxxxxxxxxxx:[YOUR-PASSWORD]@aws-0-eu-central-1.pooler.supabase.com:6543/postgres"
```

### Шаг 4: Создайте таблицы в БД

Выполните в терминале:

```bash
npx prisma migrate dev --name init
```

Эта команда:

- ✅ Создаст все 5 таблиц
- ✅ Настроит индексы
- ✅ Сгенерирует Prisma Client

### Шаг 5: Проверьте БД

Откройте Prisma Studio для просмотра:

```bash
npx prisma studio
```

Откроется в браузере: <http://localhost:5555>

---

## 📊 Тестирование API

### Тест 1: Добавить собаку

Откройте браузер (или Postman) и выполните:

```javascript
fetch('http://localhost:3000/api/dogs', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Барон',
    title: 'Чемпион России',
    image: 'data:image/jpeg;base64,...',
    gender: 'male',
    age: '3 года'
  })
})
.then(r => r.json())
.then(console.log);
```

### Тест 2: Получить всех собак

```javascript
fetch('http://localhost:3000/api/dogs')
  .then(r => r.json())
  .then(console.log);
```

### Тест 3: Добавить щенка

```javascript
fetch('http://localhost:3000/api/puppies', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Малыш',
    birthDate: '2025-01-15',
    image: 'data:image/jpeg;base64,...',
    gender: 'male',
    price: '50000 ₽',
    available: true,
    description: 'Красивый щенок'
  })
})
.then(r => r.json())
.then(console.log);
```

---

## 🔄 Следующие шаги

### 1. Обновить админ-панель

Замените LocalStorage на API вызовы:

**Было:**

```typescript
import { addDog, getDogs } from '@/lib/contentManager';

const dogs = getDogs();
```

**Стало:**

```typescript
const [dogs, setDogs] = useState([]);

useEffect(() => {
  fetch('/api/dogs')
    .then(r => r.json())
    .then(data => setDogs(data.data));
}, []);

const handleAdd = async (dog) => {
  await fetch('/api/dogs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dog)
  });
};
```

### 2. Обновить публичные страницы

Обновите хуки `useDogs` и `usePuppies`:

**Файл:** `src/hooks/useContentData.ts`

```typescript
export const useDogs = (defaultDogs: DogContent[] = []): DogContent[] => {
  const [dogs, setDogs] = useState<DogContent[]>(defaultDogs);

  useEffect(() => {
    fetch('/api/dogs')
      .then(r => r.json())
      .then(data => {
        if (data.success) {
          setDogs(data.data);
        }
      })
      .catch(() => setDogs(defaultDogs));
  }, []);

  return dogs;
};
```

### 3. Добавить защиту API

Создайте middleware для проверки авторизации:

**Файл:** `src/middleware.ts`

```typescript
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Защищаем API endpoints
  if (request.nextUrl.pathname.startsWith('/api/')) {
    const authHeader = request.headers.get('authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Проверка токена
    // ...
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/api/:path*',
};
```

---

## 🎯 Проверочный список

- [ ] Создана база данных на Supabase
- [ ] Настроен DATABASE_URL в .env
- [ ] Выполнена миграция (npx prisma migrate dev)
- [ ] Открыт Prisma Studio и видны таблицы
- [ ] Протестированы API endpoints
- [ ] Обновлена админ-панель для работы с API
- [ ] Обновлены хуки useDogs и usePuppies
- [ ] Добавлена защита API endpoints

---

## ❓ Возможные проблемы

### Проблема: "Can't reach database server"

**Решение:**

1. Проверьте DATABASE_URL в .env
2. Убедитесь, что база данных запущена
3. Проверьте интернет соединение (для облачной БД)

### Проблема: "Prisma Client not found"

**Решение:**

```bash
npx prisma generate
```

### Проблема: "Migration failed"

**Решение:**

```bash
npx prisma migrate reset
npx prisma migrate dev --name init
```

---

## 📚 Полная документация

Подробное руководство: **DATABASE_GUIDE.md**

---

**Дата:** 9 октября 2025 г.
**Статус:** ✅ Готово к использованию
