# ⚡ Быстрый старт деплоя на Netlify

## 📋 Чек-лист перед деплоем

- [ ] Код загружен в GitHub репозиторий
- [ ] Создана облачная база данных (Supabase/Neon)
- [ ] Подготовлены все переменные окружения
- [ ] Установлен `@netlify/plugin-nextjs`

## 🚀 Быстрый деплой (5 минут)

### Шаг 1: Создайте базу данных
1. Перейдите на [supabase.com](https://supabase.com)
2. Нажмите "New Project"
3. Скопируйте **Connection String** из Settings → Database
4. Сохраните для использования в Netlify

### Шаг 2: Деплой на Netlify
1. Войдите на [netlify.com](https://app.netlify.com)
2. **Add new site** → **Import an existing project**
3. Выберите **GitHub** → Авторизуйтесь
4. Выберите репозиторий **sait**
5. Netlify автоматически определит настройки из `netlify.toml`

### Шаг 3: Добавьте переменные окружения

В Netlify: **Site settings** → **Environment variables** → **Add a variable**

Добавьте следующие переменные (скопируйте ваши реальные значения):

```
DATABASE_URL = postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
NEXT_PUBLIC_SITE_URL = https://your-site.netlify.app
EMAIL_SERVER = smtp.yandex.ru
EMAIL_PORT = 465
EMAIL_SECURE = true
EMAIL_USER = kantser@khotosho.ru
EMAIL_PASSWORD = your_email_password
EMAIL_FROM = kantser@khotosho.ru
EMAIL_TO = edkantser@navitech.tech
ADMIN_PASSWORD = your_secure_admin_password
JWT_SECRET = your_random_32_char_secret_key
```

### Шаг 4: Deploy!
1. Нажмите **Deploy site**
2. Дождитесь сборки (3-5 минут)
3. Откройте ваш сайт по предоставленному URL

### Шаг 5: Примените миграции БД

После успешного деплоя, выполните в терминале:

```bash
# Установите Netlify CLI (если еще не установлен)
npm install -g netlify-cli

# Войдите в Netlify
netlify login

# Подключитесь к сайту
netlify link

# Примените миграции через Netlify функцию
# Вариант 1: Через Supabase SQL Editor
# Откройте https://app.supabase.com → SQL Editor
# Выполните SQL из prisma/migrations

# Вариант 2: Локально с DATABASE_URL от Supabase
DATABASE_URL="your_supabase_url" npx prisma migrate deploy
DATABASE_URL="your_supabase_url" npx tsx prisma/seed.ts
```

## ✅ Проверка

- [ ] Главная страница открывается: `https://your-site.netlify.app/`
- [ ] Админ-панель работает: `https://your-site.netlify.app/admin`
- [ ] API отвечает: `https://your-site.netlify.app/api/sections`
- [ ] Форма контактов работает
- [ ] Изображения загружаются

## 🔧 Настройка домена (опционально)

1. **Netlify Dashboard** → **Domain settings**
2. **Add custom domain**
3. Введите ваш домен: `hotosho.ru`
4. Следуйте инструкциям для настройки DNS:
   - Добавьте A запись: `75.2.60.5`
   - Или CNAME: `your-site.netlify.app`
5. Дождитесь активации SSL (автоматически)

## 📱 Автоматический деплой

После первоначальной настройки:
- Каждый `git push` в `main` → автоматический деплой
- Новая ветка → создается preview URL
- Pull request → preview с комментарием в PR

## 🆘 Проблемы?

### Ошибка сборки
1. Проверьте Build logs в Netlify
2. Убедитесь, что все зависимости в `package.json`
3. Проверьте Node.js версию (должна быть 20)

### База данных не подключается
1. Проверьте `DATABASE_URL` в переменных окружения
2. Убедитесь, что IP Netlify разрешен в Supabase
3. Проверьте формат connection string

### API routes 404
1. Убедитесь, что установлен `@netlify/plugin-nextjs`
2. Проверьте `netlify.toml` конфигурацию

## 📚 Полная документация

См. [NETLIFY_DEPLOY.md](./NETLIFY_DEPLOY.md) для подробных инструкций.

## 🎉 Готово!

Ваш сайт теперь доступен онлайн с автоматическими деплоями!
