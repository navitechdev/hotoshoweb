# 🚀 Инструкция по деплою на Netlify

## Подготовка к деплою

### 1. Установите зависимости
```bash
npm install
```

### 2. Создайте файл .env
Скопируйте `.env.example` в `.env` и заполните все необходимые переменные:

```bash
cp .env.example .env
```

**Важные переменные для Netlify:**

```env
# URL вашего сайта на Netlify
NEXT_PUBLIC_SITE_URL=https://your-site.netlify.app

# База данных (используйте облачный PostgreSQL)
DATABASE_URL="postgresql://user:password@host:5432/database"

# Рекомендуемые облачные базы данных:
# - Supabase (бесплатный план): https://supabase.com
# - Neon (бесплатный план): https://neon.tech
# - Railway: https://railway.app

# Настройки почты
EMAIL_SERVER=smtp.yandex.ru
EMAIL_PORT=465
EMAIL_SECURE=true
EMAIL_USER=your-email@yandex.ru
EMAIL_PASSWORD=your-email-password
EMAIL_TO=recipient@example.com

# Безопасность
ADMIN_PASSWORD=your_secure_admin_password
JWT_SECRET=your_random_jwt_secret_key_32_chars_min
```

### 3. Подготовьте базу данных

#### Вариант A: Supabase (Рекомендуется)
1. Создайте аккаунт на [supabase.com](https://supabase.com)
2. Создайте новый проект
3. Скопируйте **Connection String** из Settings → Database
4. Добавьте в `.env`:
   ```
   DATABASE_URL="postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres"
   ```

#### Вариант B: Neon
1. Создайте аккаунт на [neon.tech](https://neon.tech)
2. Создайте новый проект
3. Скопируйте connection string
4. Добавьте в `.env`

### 4. Примените миграции базы данных
```bash
npx prisma migrate deploy
npx prisma generate
```

### 5. Заполните базу данных начальными данными
```bash
npm run db:seed
```

## Деплой на Netlify

### Способ 1: Через GitHub (Рекомендуется)

1. **Загрузите код в GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/username/repository.git
   git push -u origin main
   ```

2. **Подключите репозиторий к Netlify**
   - Войдите на [netlify.com](https://netlify.com)
   - Нажмите "Add new site" → "Import an existing project"
   - Выберите GitHub и авторизуйтесь
   - Выберите ваш репозиторий
   - Netlify автоматически определит настройки из `netlify.toml`

3. **Добавьте переменные окружения в Netlify**
   - Перейдите в Site settings → Environment variables
   - Добавьте все переменные из вашего `.env` файла:
     - `DATABASE_URL`
     - `EMAIL_SERVER`
     - `EMAIL_PORT`
     - `EMAIL_SECURE`
     - `EMAIL_USER`
     - `EMAIL_PASSWORD`
     - `EMAIL_TO`
     - `ADMIN_PASSWORD`
     - `JWT_SECRET`
     - `NEXT_PUBLIC_SITE_URL`

4. **Запустите деплой**
   - Нажмите "Deploy site"
   - Дождитесь завершения сборки

### Способ 2: Через Netlify CLI

1. **Установите Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Войдите в Netlify**
   ```bash
   netlify login
   ```

3. **Инициализируйте проект**
   ```bash
   netlify init
   ```

4. **Добавьте переменные окружения**
   ```bash
   netlify env:set DATABASE_URL "your_database_url"
   netlify env:set ADMIN_PASSWORD "your_admin_password"
   netlify env:set JWT_SECRET "your_jwt_secret"
   # ... добавьте остальные переменные
   ```

5. **Деплой**
   ```bash
   netlify deploy --prod
   ```

## После деплоя

### 1. Проверьте сайт
- Основная страница: `https://your-site.netlify.app/`
- Админ-панель: `https://your-site.netlify.app/admin`
- API: `https://your-site.netlify.app/api/sections`

### 2. Настройте собственный домен (опционально)
- В Netlify: Domain settings → Add custom domain
- Следуйте инструкциям по настройке DNS

### 3. Включите HTTPS
- Netlify автоматически включает SSL/TLS
- Проверьте в Domain settings → HTTPS

## Настройка Prisma для продакшена

Убедитесь, что в `package.json` есть postinstall скрипт:

```json
{
  "scripts": {
    "postinstall": "prisma generate"
  }
}
```

Это гарантирует, что Prisma Client будет сгенерирован при деплое.

## Troubleshooting

### Ошибка: "Module not found: Can't resolve 'prisma'"
Решение: Добавьте `prisma generate` в build команду или postinstall

### Ошибка: "Database connection failed"
Решение: 
- Проверьте `DATABASE_URL` в переменных окружения Netlify
- Убедитесь, что база данных доступна из интернета
- Проверьте firewall settings вашей базы данных

### Ошибка: "API routes not working"
Решение:
- Убедитесь, что установлен плагин `@netlify/plugin-nextjs`
- Проверьте `netlify.toml` конфигурацию

### Медленная сборка
Решение:
- Используйте кэширование зависимостей (уже настроено в `netlify.toml`)
- Рассмотрите использование Netlify Build Plugin для оптимизации

## Полезные команды

```bash
# Локальная разработка
npm run dev

# Сборка для продакшена
npm run build

# Запуск продакшен версии локально
npm run start

# Prisma Studio (управление БД)
npm run db:studio

# Применить миграции
npx prisma migrate deploy

# Заполнить базу тестовыми данными
npm run db:seed
```

## Мониторинг

- **Build logs**: Netlify Dashboard → Deploys → [Your deploy] → Deploy log
- **Function logs**: Netlify Dashboard → Functions → [Function name]
- **Analytics**: Netlify Dashboard → Analytics (требует платный план)

## Рекомендации по безопасности

1. **Никогда не коммитьте .env файл**
   - Он уже добавлен в `.gitignore`

2. **Используйте сложные пароли**
   - `ADMIN_PASSWORD` должен быть длинным и уникальным
   - `JWT_SECRET` должен быть минимум 32 символа

3. **Включите HTTPS**
   - Netlify делает это автоматически

4. **Ограничьте доступ к базе данных**
   - Разрешите подключения только с Netlify IP (если возможно)

5. **Регулярно обновляйте зависимости**
   ```bash
   npm audit
   npm update
   ```

## Автоматический деплой

После настройки через GitHub, каждый push в main ветку будет автоматически запускать деплой на Netlify.

Для создания preview деплоев:
```bash
git checkout -b feature-name
git push origin feature-name
```

Netlify создаст preview URL для этой ветки.

## Поддержка

При возникновении проблем:
- Проверьте [Netlify docs](https://docs.netlify.com)
- Проверьте [Next.js on Netlify](https://docs.netlify.com/frameworks/next-js/)
- Создайте issue в репозитории проекта
