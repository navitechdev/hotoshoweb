# 🔐 Переменные окружения для Netlify

## Важно!
Все эти переменные нужно добавить в **Netlify Dashboard** → **Site settings** → **Environment variables**

## 📋 Список всех переменных

| Переменная | Значение | Описание | Обязательно |
|------------|----------|----------|-------------|
| `DATABASE_URL` | `postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres` | URL подключения к PostgreSQL (Supabase/Neon) | ✅ Да |
| `NEXT_PUBLIC_SITE_URL` | `https://your-site.netlify.app` | URL вашего сайта на Netlify | ✅ Да |
| `NEXT_PUBLIC_SITE_NAME` | `Наследие Бурятии` | Название сайта | Нет |
| `NEXT_PUBLIC_PHONE` | `+79991234567` | Контактный телефон | Нет |
| `EMAIL_SERVER` | `smtp.yandex.ru` | SMTP сервер для отправки почты | ✅ Да |
| `EMAIL_PORT` | `465` | Порт SMTP сервера | ✅ Да |
| `EMAIL_SECURE` | `true` | Использовать SSL/TLS | ✅ Да |
| `EMAIL_USER` | `kantser@khotosho.ru` | Email для отправки | ✅ Да |
| `EMAIL_PASSWORD` | `ваш_пароль_email` | Пароль от email | ✅ Да |
| `EMAIL_FROM` | `kantser@khotosho.ru` | Email отправителя | ✅ Да |
| `EMAIL_FROM_NAME` | `Наследие Бурятии` | Имя отправителя | Нет |
| `EMAIL_TO` | `edkantser@navitech.tech` | Email получателя заявок | ✅ Да |
| `ADMIN_PASSWORD` | `ваш_сложный_пароль` | Пароль для входа в админ-панель | ✅ Да |
| `JWT_SECRET` | `случайная_строка_минимум_32_символа` | Секретный ключ для JWT токенов | ✅ Да |

## 📝 Как добавить переменные в Netlify

### Через веб-интерфейс

1. Откройте ваш проект на [Netlify Dashboard](https://app.netlify.com)
2. Перейдите в **Site settings**
3. Выберите **Environment variables** в боковом меню
4. Нажмите **Add a variable**
5. Введите **Key** (название переменной) и **Value** (значение)
6. Выберите **Same value for all deploy contexts** (или настройте отдельно для production/preview)
7. Нажмите **Create variable**
8. Повторите для всех переменных из таблицы выше

### Через Netlify CLI

```bash
# Установите Netlify CLI (если еще не установлен)
npm install -g netlify-cli

# Войдите в Netlify
netlify login

# Перейдите в папку проекта и подключите сайт
cd d:\Project\sait
netlify link

# Добавьте переменные
netlify env:set DATABASE_URL "postgresql://..."
netlify env:set NEXT_PUBLIC_SITE_URL "https://your-site.netlify.app"
netlify env:set EMAIL_SERVER "smtp.yandex.ru"
netlify env:set EMAIL_PORT "465"
netlify env:set EMAIL_SECURE "true"
netlify env:set EMAIL_USER "kantser@khotosho.ru"
netlify env:set EMAIL_PASSWORD "ваш_пароль"
netlify env:set EMAIL_FROM "kantser@khotosho.ru"
netlify env:set EMAIL_FROM_NAME "Наследие Бурятии"
netlify env:set EMAIL_TO "edkantser@navitech.tech"
netlify env:set ADMIN_PASSWORD "ваш_админ_пароль"
netlify env:set JWT_SECRET "ваш_jwt_секрет_минимум_32_символа"
netlify env:set NEXT_PUBLIC_SITE_NAME "Наследие Бурятии"
netlify env:set NEXT_PUBLIC_PHONE "+79991234567"

# Проверьте добавленные переменные
netlify env:list
```

## 🔒 Безопасность

### Генерация безопасных паролей

#### JWT_SECRET (минимум 32 символа)
```bash
# На Windows (PowerShell)
-join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | % {[char]$_})

# На Linux/Mac
openssl rand -base64 32

# Или используйте онлайн генератор:
# https://generate-random.org/api-key-generator (выберите 32+ символов)
```

#### ADMIN_PASSWORD
```bash
# Используйте сложный пароль (минимум 12 символов)
# Комбинация букв, цифр и специальных символов
# Например: MySecure@Password2024!
```

### ⚠️ Важно!

1. **Никогда не коммитьте** `.env` файл в Git
2. **Используйте разные пароли** для разработки и продакшена
3. **JWT_SECRET должен быть уникальным** для каждого окружения
4. **EMAIL_PASSWORD** - используйте пароль приложения (app password), а не основной пароль email

### Для Yandex Email

Если используете Yandex:
1. Перейдите в [Настройки Яндекс.Почты](https://id.yandex.ru/security)
2. Включите **"Пароли приложений"**
3. Создайте новый пароль для приложения
4. Используйте этот пароль в `EMAIL_PASSWORD`

## 🗄️ Настройка базы данных

### Supabase (Рекомендуется)

1. Зарегистрируйтесь на [supabase.com](https://supabase.com)
2. Создайте новый проект
3. Перейдите в **Settings** → **Database**
4. Скопируйте **Connection String** из раздела **Connection string**
5. Формат будет примерно таким:
   ```
   postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
   ```
6. Замените `[YOUR-PASSWORD]` на ваш реальный пароль БД
7. Используйте эту строку как `DATABASE_URL`

### Neon

1. Зарегистрируйтесь на [neon.tech](https://neon.tech)
2. Создайте новый проект
3. Скопируйте connection string
4. Формат:
   ```
   postgresql://[user]:[password]@[endpoint].neon.tech/[dbname]?sslmode=require
   ```
5. Используйте как `DATABASE_URL`

### Railway

1. Зарегистрируйтесь на [railway.app](https://railway.app)
2. Создайте новый PostgreSQL сервис
3. Скопируйте connection string из Variables
4. Используйте как `DATABASE_URL`

## ✅ Проверка

После добавления всех переменных:

1. Перейдите в **Deploys**
2. Нажмите **Trigger deploy** → **Clear cache and deploy site**
3. Дождитесь завершения деплоя
4. Проверьте логи сборки на наличие ошибок

## 📞 Поддержка

Если возникли проблемы с переменными окружения:
- Проверьте правильность написания имен переменных (регистр важен!)
- Убедитесь, что значения в кавычках (если содержат пробелы или спецсимволы)
- После изменения переменных обязательно сделайте redeploy
- Проверьте логи функций: **Functions** → **[Function name]** → **Logs**
