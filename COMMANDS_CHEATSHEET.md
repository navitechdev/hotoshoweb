# 🚀 Шпаргалка - Деплой на Netlify

## Команды для деплоя

### 1. Подготовка

```bash
# Установка зависимостей
npm install

# Проверка сборки локально
npm run build

# Запуск локального сервера
npm run start
```

### 2. Git и GitHub

```bash
# Инициализация Git (если нужно)
git init

# Добавление всех файлов
git add .

# Коммит изменений
git commit -m "Ready for Netlify deployment"

# Добавление remote репозитория
git remote add origin https://github.com/username/repo.git

# Отправка в GitHub
git push -u origin main
```

### 3. Netlify CLI (опционально)

```bash
# Установка Netlify CLI глобально
npm install -g netlify-cli

# Вход в Netlify
netlify login

# Инициализация проекта
netlify init

# Добавление переменных окружения
netlify env:set DATABASE_URL "postgresql://..."
netlify env:set ADMIN_PASSWORD "your_password"
netlify env:set JWT_SECRET "your_secret_32_chars_min"

# Просмотр всех переменных
netlify env:list

# Деплой на production
netlify deploy --prod

# Просмотр логов
netlify logs:function

# Открыть админ-панель
netlify open:admin
```

### 4. Prisma и база данных

```bash
# С локальной БД
npx prisma migrate dev
npx prisma generate
npx tsx prisma/seed.ts

# С удаленной БД (Supabase/Neon)
DATABASE_URL="postgresql://..." npx prisma migrate deploy
DATABASE_URL="postgresql://..." npx prisma generate
DATABASE_URL="postgresql://..." npx tsx prisma/seed.ts

# Открыть Prisma Studio
npx prisma studio

# Применить миграции без генерации новых
npx prisma db push

# Сбросить БД (ОСТОРОЖНО! Удалит все данные)
npx prisma migrate reset
```

### 5. Полезные команды

```bash
# Проверка ошибок TypeScript
npm run lint

# Очистка кэша Next.js
rm -rf .next
# Или на Windows PowerShell:
Remove-Item -Recurse -Force .next

# Полная переустановка зависимостей
rm -rf node_modules package-lock.json
npm install
# Или на Windows PowerShell:
Remove-Item -Recurse -Force node_modules, package-lock.json
npm install

# Проверка безопасности
npm audit
npm audit fix

# Обновление зависимостей
npm update
```

## Переменные окружения - Быстрая копипаста

### Для Netlify UI

```
DATABASE_URL
NEXT_PUBLIC_SITE_URL
EMAIL_SERVER
EMAIL_PORT
EMAIL_SECURE
EMAIL_USER
EMAIL_PASSWORD
EMAIL_FROM
EMAIL_TO
ADMIN_PASSWORD
JWT_SECRET
```

### Для Netlify CLI

```bash
netlify env:set DATABASE_URL "postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres"
netlify env:set NEXT_PUBLIC_SITE_URL "https://your-site.netlify.app"
netlify env:set EMAIL_SERVER "smtp.yandex.ru"
netlify env:set EMAIL_PORT "465"
netlify env:set EMAIL_SECURE "true"
netlify env:set EMAIL_USER "kantser@khotosho.ru"
netlify env:set EMAIL_PASSWORD "your_password"
netlify env:set EMAIL_FROM "kantser@khotosho.ru"
netlify env:set EMAIL_TO "edkantser@navitech.tech"
netlify env:set ADMIN_PASSWORD "your_admin_password"
netlify env:set JWT_SECRET "your_secret_min_32_chars"
```

## Генерация секретных ключей

### JWT_SECRET (PowerShell)

```powershell
-join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | % {[char]$_})
```

### JWT_SECRET (Linux/Mac)

```bash
openssl rand -base64 32
```

### JWT_SECRET (Node.js)

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Проверка после деплоя

### Curl команды для проверки API

```bash
# Проверка API sections
curl https://your-site.netlify.app/api/sections

# Проверка конкретной страницы
curl https://your-site.netlify.app/api/sections?page=home

# Проверка с красивым форматированием (если установлен jq)
curl https://your-site.netlify.app/api/sections | jq
```

### Проверка через браузер

```
Главная:      https://your-site.netlify.app/
О питомнике:  https://your-site.netlify.app/about/
Порода:       https://your-site.netlify.app/breed/
Контакты:     https://your-site.netlify.app/contact/
Админ:        https://your-site.netlify.app/admin/
API:          https://your-site.netlify.app/api/sections
```

## Troubleshooting - Быстрые решения

### Ошибка: "Module not found"

```bash
# Очистите кэш и переустановите
rm -rf .next node_modules package-lock.json
npm install
```

### Ошибка: "Database connection failed"

```bash
# Проверьте DATABASE_URL
netlify env:get DATABASE_URL

# Проверьте подключение локально
DATABASE_URL="your_url" npx prisma db push
```

### Ошибка: "Prisma Client not generated"

```bash
# Сгенерируйте Prisma Client
npx prisma generate

# Проверьте postinstall скрипт в package.json
# Должно быть: "postinstall": "prisma generate"
```

### Сайт не обновляется после изменений

```bash
# Очистите кэш и redeploy
netlify deploy --prod --build

# Или через UI: Deploys → Trigger deploy → Clear cache and deploy site
```

### API routes возвращают 404

1. Проверьте `netlify.toml` - должен быть плагин `@netlify/plugin-nextjs`
2. Проверьте `package.json` - должен быть `@netlify/plugin-nextjs` в devDependencies
3. Очистите кэш и redeploy

## Ссылки на документацию

- [Netlify Docs](https://docs.netlify.com)
- [Next.js on Netlify](https://docs.netlify.com/frameworks/next-js/)
- [Netlify Environment Variables](https://docs.netlify.com/environment-variables/overview/)
- [Prisma Docs](https://www.prisma.io/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Next.js Docs](https://nextjs.org/docs)

## Горячие клавиши Netlify CLI

```bash
netlify dev          # Запуск локального сервера с функциями Netlify
netlify deploy       # Preview deploy
netlify deploy --prod # Production deploy
netlify open         # Открыть сайт в браузере
netlify open:admin   # Открыть админ-панель Netlify
netlify logs         # Просмотр логов
netlify status       # Статус сайта
netlify unlink       # Отключить от текущего сайта
```

## Автоматизация

### Скрипт для быстрого деплоя (PowerShell)

```powershell
# deploy.ps1
Write-Host "🚀 Деплой на Netlify..." -ForegroundColor Green

# Сборка
npm run build

# Git commit
git add .
$message = Read-Host "Commit message"
git commit -m $message

# Push
git push origin main

Write-Host "✅ Деплой запущен! Проверьте Netlify Dashboard" -ForegroundColor Green
```

### Скрипт для быстрого деплоя (Bash)

```bash
#!/bin/bash
# deploy.sh

echo "🚀 Деплой на Netlify..."

# Сборка
npm run build

# Git commit
git add .
read -p "Commit message: " message
git commit -m "$message"

# Push
git push origin main

echo "✅ Деплой запущен! Проверьте Netlify Dashboard"
```

---

**💡 Совет:** Сохраните этот файл в закладки для быстрого доступа к командам!
