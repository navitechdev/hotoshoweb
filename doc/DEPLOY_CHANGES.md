# 📦 Подготовка к деплою на Netlify - Изменения

## ✅ Выполненные обновления

### 1. Конфигурация Netlify (`netlify.toml`)

- ✅ Обновлен путь публикации: `build` → `.next`
- ✅ Обновлена версия Node.js: `18` → `20`
- ✅ Добавлен плагин `@netlify/plugin-nextjs`
- ✅ Настроены redirects для Next.js
- ✅ Добавлены security headers
- ✅ Настроено кэширование для статики и изображений
- ✅ Добавлена конфигурация для Netlify Functions

### 2. Next.js конфигурация (`next.config.mjs`)

- ✅ Удален `distDir: 'build'` (используется стандартный `.next`)
- ✅ Обновлен `SITE_URL`: `n-buryatii.ru` → `hotosho.ru`
- ✅ Оставлен `unoptimized: true` для совместимости с Netlify
- ✅ Сохранен `trailingSlash: true` для красивых URL

### 3. Package.json

- ✅ Добавлен `@netlify/plugin-nextjs` в devDependencies
- ✅ Добавлен скрипт `postinstall: "prisma generate"`
- ✅ Все существующие скрипты сохранены

### 4. Переменные окружения (`.env.example`)

- ✅ Обновлен `NEXT_PUBLIC_SITE_URL` → `hotosho.ru`
- ✅ Удален реальный пароль email (заменен на placeholder)
- ✅ Добавлены примеры для Supabase, Neon, Railway
- ✅ Добавлены комментарии для облачных БД
- ✅ Добавлена информация о JWT_SECRET (минимум 32 символа)

### 5. Документация

- ✅ **NETLIFY_DEPLOY.md** - полная инструкция по деплою
  - Подготовка к деплою
  - Настройка базы данных (Supabase/Neon/Railway)
  - Деплой через GitHub (рекомендуемый способ)
  - Деплой через Netlify CLI
  - Настройка переменных окружения
  - Применение миграций Prisma
  - Настройка домена
  - Troubleshooting
  - Мониторинг и безопасность

- ✅ **QUICK_DEPLOY.md** - быстрый старт за 5 минут
  - Чек-лист перед деплоем
  - Пошаговая инструкция
  - Проверка после деплоя
  - Настройка домена
  - Решение типичных проблем

## 🎯 Следующие шаги для деплоя

### 1. Подготовка базы данных

```bash
# Вариант 1: Supabase (рекомендуется)
# 1. Зарегистрируйтесь на https://supabase.com
# 2. Создайте новый проект
# 3. Скопируйте Connection String из Settings → Database

# Вариант 2: Neon
# 1. Зарегистрируйтесь на https://neon.tech
# 2. Создайте проект
# 3. Скопируйте connection string
```

### 2. Загрузка в GitHub

```bash
# Инициализация Git (если еще не сделано)
git init
git add .
git commit -m "Подготовка к деплою на Netlify"

# Создайте репозиторий на GitHub и загрузите код
git remote add origin https://github.com/username/repository.git
git branch -M main
git push -u origin main
```

### 3. Деплой на Netlify

```bash
# Способ 1: Через веб-интерфейс (рекомендуется)
# 1. Перейдите на https://app.netlify.com
# 2. Add new site → Import existing project
# 3. Выберите GitHub → Выберите репозиторий
# 4. Netlify автоматически использует настройки из netlify.toml
# 5. Добавьте переменные окружения (см. ниже)
# 6. Deploy site

# Способ 2: Через CLI
npm install -g netlify-cli
netlify login
netlify init
# Следуйте инструкциям в терминале
```

### 4. Переменные окружения в Netlify

В **Site settings** → **Environment variables** добавьте:

```
DATABASE_URL = postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
NEXT_PUBLIC_SITE_URL = https://your-site.netlify.app
NEXT_PUBLIC_SITE_NAME = Наследие Бурятии
NEXT_PUBLIC_PHONE = +79991234567
EMAIL_SERVER = smtp.yandex.ru
EMAIL_PORT = 465
EMAIL_SECURE = true
EMAIL_USER = kantser@khotosho.ru
EMAIL_PASSWORD = your_email_password
EMAIL_FROM = kantser@khotosho.ru
EMAIL_FROM_NAME = Наследие Бурятии
EMAIL_TO = edkantser@navitech.tech
ADMIN_PASSWORD = your_secure_admin_password
JWT_SECRET = your_random_32_character_secret_key_here
```

### 5. Применение миграций

```bash
# После успешного деплоя
# Вариант 1: Через Supabase SQL Editor
# 1. Откройте https://app.supabase.com
# 2. SQL Editor → New query
# 3. Скопируйте содержимое из prisma/migrations

# Вариант 2: Локально с Supabase DATABASE_URL
DATABASE_URL="your_supabase_url" npx prisma migrate deploy
DATABASE_URL="your_supabase_url" npx prisma generate
DATABASE_URL="your_supabase_url" npx tsx prisma/seed.ts
```

## 📋 Проверочный список

После деплоя проверьте:

- [ ] Сайт открывается по URL
- [ ] Главная страница загружается
- [ ] Страница "О нас" работает
- [ ] Страница "Порода" работает
- [ ] Страница "Контакты" работает
- [ ] Админ-панель доступна `/admin`
- [ ] API работает `/api/sections`
- [ ] Форма обратной связи отправляет письма
- [ ] Изображения загружаются
- [ ] Все стили применены корректно

## 🔐 Безопасность

Важно:

- ✅ `.env` файл в `.gitignore` (не будет загружен в GitHub)
- ✅ `.env.example` обновлен (без реальных паролей)
- ✅ Используйте сложные пароли в Netlify Environment Variables
- ✅ `JWT_SECRET` должен быть случайным и длинным (минимум 32 символа)
- ✅ После первого деплоя смените `ADMIN_PASSWORD`

## 🚀 Автоматизация

После настройки:

- Каждый `git push` в `main` → автоматический деплой на production
- Pull Request → создается preview deployment
- Новая ветка → создается branch deployment

## 📞 Поддержка

Вопросы? Проблемы?

- 📖 См. [NETLIFY_DEPLOY.md](./NETLIFY_DEPLOY.md) - полная документация
- ⚡ См. [QUICK_DEPLOY.md](./QUICK_DEPLOY.md) - быстрый старт
- 🌐 [Netlify Docs](https://docs.netlify.com)
- 🔷 [Next.js on Netlify](https://docs.netlify.com/frameworks/next-js/)

## ✨ Готово к деплою

Все файлы обновлены и готовы для деплоя на Netlify. Следуйте инструкциям выше для успешного запуска.
