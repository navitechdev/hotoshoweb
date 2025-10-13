# ⚡ Supabase - Быстрая настройка (3 минуты)

## 📋 Что нужно сделать

### 1️⃣ Создайте проект на Supabase (2 минуты)

**Перейдите:** <https://supabase.com/dashboard/projects>

**Действия:**

```
1. Sign In (через GitHub)
2. New Project
3. Заполните:
   Name: kennel-db
   Password: [придумайте и СОХРАНИТЕ]
   Region: Europe (Frankfurt)
4. Create new project
5. Ждите 1-2 минуты
```

---

### 2️⃣ Скопируйте строку подключения (30 секунд)

**В Supabase:**

```
Settings (⚙️) → Database → Connection string → URI
```

**Скопируйте строку типа:**

```
postgresql://postgres.xxxxxx:[YOUR-PASSWORD]@aws-0-eu-central-1.pooler.supabase.com:5432/postgres
```

**❗ ВАЖНО:** Замените `[]` на ваш реальный пароль!

---

### 3️⃣ Обновите .env файл (10 секунд)

**Откройте файл:** `d:\Project\sait\.env`

**Найдите строку:**

```env
DATABASE_URL='https://vfnetcyqsyxtltpcrkgb.supabase.co'
```

**Замените на:**

```env
DATABASE_URL="postgresql://postgres.ваш_проект:ваш_пароль@aws-0-eu-central-1.pooler.supabase.com:5432/postgres"
```

**Сохраните файл:** `Ctrl+S`

---

### 4️⃣ Создайте таблицы (30 секунд)

**В терминале PowerShell:**

```powershell
npm run db:migrate
```

**Ожидаемый результат:**

```
✔ Generated Prisma Client
✔ Applied migration(s)
```

---

### 5️⃣ Заполните данными (10 секунд)

```powershell
npm run db:seed
```

**Ожидаемый результат:**

```
✅ Добавлено 3 собак
✅ Добавлено 3 щенков
✅ База данных успешно заполнена!
```

---

### 6️⃣ Проверьте результат (30 секунд)

**Вариант А: Prisma Studio (локально)**

```powershell
npm run db:studio
```

Откроется: <http://localhost:5555>

**Вариант Б: Supabase (онлайн)**

```
Supabase → Table Editor → Увидите 5 таблиц
```

---

## ✅ Готово

Теперь база данных настроена и готова к использованию!

**Проверьте API:**

```
http://localhost:3000/api/dogs
http://localhost:3000/api/puppies
```

---

## ❌ Если что-то пошло не так

### Ошибка: "Can't reach database server"

**Решение:**

1. Проверьте DATABASE_URL в .env
2. Убедитесь, что заменили [YOUR-PASSWORD] на реальный пароль
3. Проверьте, что строка начинается с `postgresql://`

### Ошибка: "Authentication failed"

**Решение:**
Неправильный пароль. Проверьте:

1. Пароль из шага 1
2. Специальные символы нужно закодировать:
   - @ → %40

   - # → %23

   - $ → %24

### Всё равно не работает?

**Запустите интерактивный скрипт:**

```powershell
.\setup-supabase.ps1
```

Или читайте полную инструкцию: `SUPABASE_SETUP.md`

---

**Время настройки:** ~3 минуты  
**Дата:** 9 октября 2025 г.
