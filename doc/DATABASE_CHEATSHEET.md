# 🗄️ База данных - Шпаргалка

## ⚡ Быстрые команды

```bash
# Создать таблицы в БД
npm run db:migrate

# Заполнить тестовыми данными
npm run db:seed

# Открыть GUI для БД
npm run db:studio

# Обновить Prisma Client
npm run db:generate
```

---

## 🔌 API Примеры

### Собаки

```javascript
// GET - получить всех
fetch('/api/dogs').then(r => r.json()).then(console.log);

// POST - добавить
fetch('/api/dogs', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Барон',
    title: 'Чемпион',
    image: '/images/dog.jpg',
    gender: 'male',
    age: '3 года'
  })
});

// PUT - обновить
fetch('/api/dogs', {
  method: 'PUT',
  body: JSON.stringify({ id: 1, name: 'Новое имя' })
});

// DELETE - удалить
fetch('/api/dogs?id=1', { method: 'DELETE' });
```

### Щенки

```javascript
// GET - получить всех
fetch('/api/puppies').then(r => r.json()).then(console.log);

// POST - добавить
fetch('/api/puppies', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Малыш',
    birthDate: '2025-01-15',
    image: '/images/puppy.jpg',
    gender: 'male',
    price: '50000 ₽',
    available: true,
    description: 'Красивый щенок'
  })
});
```

---

## 📊 Структура БД

### dogs
```
id         : Int (autoincrement)
name       : String
title      : String
image      : Text
gender     : String ('male' | 'female')
age        : String
createdAt  : DateTime
updatedAt  : DateTime
```

### puppies
```
id          : Int (autoincrement)
name        : String
birthDate   : String
image       : Text
gender      : String ('male' | 'female')
price       : String
available   : Boolean
description : Text
createdAt   : DateTime
updatedAt   : DateTime
```

### images
```
id        : String (CUID)
url       : Text
alt       : String
section   : String
createdAt : DateTime
updatedAt : DateTime
```

### text_contents
```
id        : String (CUID)
text      : Text
section   : String
type      : String ('heading' | 'paragraph' | 'description')
createdAt : DateTime
updatedAt : DateTime
```

---

## 🚀 Первый запуск

1. **Создайте БД на Supabase**
   - https://supabase.com → New project

2. **Скопируйте DATABASE_URL**
   - Settings → Database → Connection string

3. **Вставьте в .env**
   ```env
   DATABASE_URL="postgresql://..."
   ```

4. **Создайте таблицы**
   ```bash
   npm run db:migrate
   ```

5. **Заполните данными**
   ```bash
   npm run db:seed
   ```

6. **Откройте GUI**
   ```bash
   npm run db:studio
   ```

---

## 🔧 Prisma команды

```bash
# Миграции
npx prisma migrate dev        # Создать и применить миграцию
npx prisma migrate deploy     # Применить на production
npx prisma migrate reset      # Сбросить БД (осторожно!)

# Генерация
npx prisma generate           # Сгенерировать Prisma Client

# База данных
npx prisma db push            # Push схему без миграции
npx prisma db pull            # Pull схему из БД
npx prisma db seed            # Запустить seed

# Инструменты
npx prisma studio             # Открыть GUI
npx prisma validate           # Проверить schema.prisma
npx prisma format             # Форматировать schema.prisma
```

---

## 📝 Использование в коде

```typescript
import prisma from '@/lib/prisma';

// Получить всех собак
const dogs = await prisma.dog.findMany();

// Получить одну собаку
const dog = await prisma.dog.findUnique({
  where: { id: 1 }
});

// Создать собаку
const newDog = await prisma.dog.create({
  data: {
    name: 'Барон',
    title: 'Чемпион',
    image: '/images/dog.jpg',
    gender: 'male',
    age: '3 года'
  }
});

// Обновить собаку
const updated = await prisma.dog.update({
  where: { id: 1 },
  data: { name: 'Новое имя' }
});

// Удалить собаку
await prisma.dog.delete({
  where: { id: 1 }
});

// Фильтрация
const males = await prisma.dog.findMany({
  where: { gender: 'male' }
});

// Сортировка
const sorted = await prisma.dog.findMany({
  orderBy: { createdAt: 'desc' }
});

// Пагинация
const paginated = await prisma.dog.findMany({
  skip: 0,
  take: 10
});
```

---

## ⚠️ Важно помнить

- 🔴 **НЕ** коммитьте `.env` файл
- 🔴 **НЕ** используйте `migrate reset` на production
- 🟡 Всегда делайте бэкапы перед миграциями
- 🟢 Используйте `prisma studio` для просмотра данных

---

## 📚 Документация

- **Полный гайд:** `DATABASE_GUIDE.md`
- **Быстрый старт:** `DATABASE_QUICKSTART.md`
- **Отчёт:** `DATABASE_REPORT.md`
