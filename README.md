# Наследие Бурятии - Питомник Хотошо/Бурятская собака

Современный веб-сайт питомника Хотошо/Бурятская собака с CMS-системой для управления контентом.

## 🚀 Технологии

- **Frontend:** Next.js 15.5.2 (Pages Router)
- **Backend:** Next.js API Routes
- **Database:** PostgreSQL с Prisma ORM
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** React Icons
- **Email:** Nodemailer
- **Auth:** JWT (JSON Web Tokens)
- **Image Optimization:** Next/Image
- **TypeScript:** Полная типизация

## 📦 Возможности

- ✅ Адаптивный дизайн (мобильные, планшеты, десктоп)
- ✅ Админ-панель для управления контентом
- ✅ База данных с Prisma ORM
- ✅ Форма обратной связи с отправкой email
- ✅ Модальные окна для просмотра изображений
- ✅ SEO оптимизация
- ✅ Анимации и переходы
- ✅ Карточки собак и щенков
- ✅ Секции: О питомнике, Порода, Контакты

## 🎯 Быстрый старт деплоя

### Вариант 1: Netlify (Рекомендуется)

```bash
# 1. Клонируйте репозиторий
git clone <ваш-репозиторий-url>
cd sait

# 2. Установите зависимости
npm install

# 3. Следуйте инструкциям в документации
```

📖 **[QUICK_DEPLOY.md](./QUICK_DEPLOY.md)** - Быстрый деплой за 5 минут  
📚 **[NETLIFY_DEPLOY.md](./NETLIFY_DEPLOY.md)** - Полная документация  
🔐 **[ENVIRONMENT_VARIABLES.md](./ENVIRONMENT_VARIABLES.md)** - Переменные окружения

### Вариант 2: Vercel

1. **Подготовка репозитория**

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <ваш-репозиторий-url>
   git push -u origin main
   ```

2. **Развертывание на Vercel**
   - Войдите в [Vercel](https://vercel.com)
   - Нажмите "New Project"
   - Импортируйте ваш репозиторий
   - Настройте переменные окружения (см. раздел "Переменные окружения")
   - Нажмите "Deploy"

3. **Настройка домена**
   - В панели Vercel перейдите в настройки проекта
   - Выберите "Domains"
   - Добавьте ваш домен и следуйте инструкциям по верификации

### Локальная разработка

1. Установите зависимости:

   ```bash
   npm install
   # или
   yarn
   ```

2. Создайте файл `.env.local` на основе `.env.example`

3. Запустите сервер разработки:

   ```bash
   npm run dev
   # или
   yarn dev
   ```

4. Откройте [http://localhost:3000](http://localhost:3000) в браузере

### Переменные окружения

Создайте файл `.env.local` в корне проекта со следующая переменными:

```env
# Базовые настройки
NEXT_PUBLIC_SITE_URL=https://ваш-домен.ру
NEXT_PUBLIC_SITE_NAME="Наследие Бурятии"
NEXT_PUBLIC_PHONE="+79991234567"

# Настройки почты (для формы обратной связи)
EMAIL_SERVER=smtp.yandex.ru
EMAIL_PORT=465
EMAIL_SECURE=true
EMAIL_USER=ваш-email@yandex.ru
EMAIL_PASSWORD=ваш-пароль
EMAIL_FROM=ваш-email@yandex.ru
EMAIL_FROM_NAME="Наследие Бурятии"
EMAIL_TO=ваш-личный-email@gmail.com
```

### Сборка для продакшена

```bash
# Сборка приложения
npm run build

# Экспорт статических файлов
npm run export

# Запуск сервера
npm start
```

## 📝 Лицензия

Этот проект лицензирован по лицензии MIT.

## 📦 Установка

1. Клонируйте репозиторий:

   ```bash
   git clone https://github.com/your-username/nasledie-buryatii.git
   cd nasledie-buryatii
   ```

2. Установите зависимости:

   ```bash
   npm install
   # или
   yarn install
   # или
   pnpm install
   ```

3. Создайте файл `.env.local` в корне проекта и заполните переменные окружения:

   ```env
   # Базовые настройки
   NEXT_PUBLIC_SITE_URL=https://n-buryatii.ru
   NEXT_PUBLIC_SITE_NAME="Наследие Бурятии"
   NEXT_PUBLIC_PHONE="+79991234567"

   # Настройки почты (для формы обратной связи)
   EMAIL_SERVER=smtp.yandex.ru
   EMAIL_PORT=465
   EMAIL_SECURE=true
   EMAIL_USER=your-email@yandex.ru
   EMAIL_PASSWORD=your-email-password
   EMAIL_FROM=your-email@yandex.ru
   EMAIL_FROM_NAME="Наследие Бурятии"
   EMAIL_TO=your-personal-email@gmail.com
   ```

## 🛠️ Разработка

Запустите сервер разработки:

```bash
npm run dev
# или
yarn dev
# или
pnpm dev
# или
bun dev
```

Откройте [http://localhost:3000](http://localhost:3000) в браузере.

## 🚀 Продакшн

1. Соберите приложение:

   ```bash
   npm run build
   # или
   yarn build
   # или
   pnpm build
   ```

2. Запустите продакшн-сервер:

   ```bash
   npm start
   # или
   yarn start
   # или
   pnpm start
   ```

## 🔧 Настройка окружения

| Переменная | Описание | Пример |
|------------|----------|--------|
| `NEXT_PUBLIC_SITE_URL` | Базовый URL сайта | `https://hotosho.ru` |
| `NEXT_PUBLIC_SITE_NAME` | Название сайта | `"Наследие Бурятии"` |
| `NEXT_PUBLIC_PHONE` | Контактный телефон | `"+79777221215"` |
| `EMAIL_SERVER` | SMTP сервер | `smtp.yandex.ru` |
| `EMAIL_PORT` | Порт SMTP | `465` |
| `EMAIL_SECURE` | Использовать SSL/TLS | `true` |
| `EMAIL_USER` | Email для отправки писем | `your-email@yandex.ru` |
| `EMAIL_PASSWORD` | Пароль от почты | `your-email-password` |
| `EMAIL_FROM` | Email отправителя | `your-email@yandex.ru` |
| `EMAIL_FROM_NAME` | Имя отправителя | `"Наследие Бурятии"` |
| `EMAIL_TO` | Email для получения заявок | `your-personal-email@gmail.com` |

## 📝 Лицензия

Этот проект лицензирован по лицензии MIT.
