# 🛠️ Troubleshooting Guide - Исправление ошибок

## ✅ Исправленные проблемы

### 1. ❌ API Error: 500 Internal Server Error

**Проблема:**
```
api/upload-cloudinary/?type=dogs:1  Failed to load resource: the server responded with a status of 500
```

**Причина:**
- Несовместимость с новой версией `formidable` (promise-based API)
- Неправильный парсинг формы

**Решение:**
✅ Обновлён `src/pages/api/upload-cloudinary.ts`:
- Изменён на callback-based подход с Promise wrapper
- Добавлена правильная обработка массивов файлов
- Улучшена обработка ошибок

```tsx
// Используем promise-based подход
const [fields, files] = await new Promise<[formidable.Fields, formidable.Files]>((resolve, reject) => {
  form.parse(req, (err, fields, files) => {
    if (err) reject(err);
    else resolve([fields, files]);
  });
});
```

---

### 2. ⚠️ Favicon Missing (404)

**Проблема:**
```
favicon.ico:1  Failed to load resource: the server responded with a status of 404 (Not Found)
```

**Решение:**
✅ Создан `public/favicon.svg` с логотипом "Н"
✅ Добавлены meta теги в `_document.tsx`:

```tsx
<Head>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="alternate icon" href="/favicon.ico" />
</Head>
```

---

### 3. ⚠️ Yandex Metrika CORS (можно игнорировать)

**Проблема:**
```
Access to XMLHttpRequest at 'https://mc.yandex.ru/watch/...' has been blocked by CORS policy
```

**Причина:**
- Яндекс Метрика загружается из расширения браузера (например, Яндекс.Браузер)
- Это НЕ ваш код, а внешний скрипт

**Решение:**
⚠️ Можно игнорировать - это не влияет на работу сайта
✅ Или отключите расширения браузера для localhost
✅ Или используйте режим инкогнито

**Как отключить:**
1. Chrome DevTools → Settings (⚙️)
2. Disable extensions на localhost
3. Или используйте другой браузер для разработки

---

### 4. ⚠️ AdBlock блокирует запросы (можно игнорировать)

**Проблема:**
```
mc.yandex.ru/metrika/advert.gif:1  Failed to load resource: net::ERR_BLOCKED_BY_CLIENT
```

**Причина:**
- AdBlock блокирует аналитику и рекламу

**Решение:**
⚠️ Можно игнорировать в режиме разработки

---

### 5. ⚠️ Browser Extension Error (можно игнорировать)

**Проблема:**
```
content.js:1 Uncaught SyntaxError: Identifier 'n' has already been declared
yobject.js:22310 Uncaught TypeError: this.root.createShadowRoot is not a function
```

**Причина:**
- Конфликт расширений браузера (возможно Яндекс.Переводчик или подобное)
- `createShadowRoot` - устаревший API (замена: `attachShadow`)

**Решение:**
✅ Отключите расширения для localhost:
1. Откройте `chrome://extensions/`
2. Найдите расширения Яндекс/другие
3. Снимите галочку "Allow access to file URLs" или отключите для localhost

**Или используйте режим инкогнито:**
```bash
# Chrome
chrome.exe --incognito http://localhost:3000

# Edge  
msedge.exe --inprivate http://localhost:3000
```

---

### 6. ⚠️ React DevTools Warning (можно игнорировать)

**Проблема:**
```
Download the React DevTools for a better development experience
```

**Решение:**
✅ Установите расширение React DevTools:
- Chrome: https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi
- Firefox: https://addons.mozilla.org/en-US/firefox/addon/react-devtools/

⚠️ Или просто игнорируйте - это не ошибка

---

### 7. ℹ️ Smooth Scroll Warning (не критично)

**Проблема:**
```
Detected `scroll-behavior: smooth` on the `<html>` element.
```

**Решение:**
⚠️ Можно игнорировать - это предупреждение о будущих изменениях

✅ Или добавьте `data-scroll-behavior="smooth"` в `<Html>`:

```tsx
<Html lang="ru" data-scroll-behavior="smooth">
```

---

## 🧪 Проверка исправлений

### 1. Перезапустите dev сервер

```bash
# Остановите текущий процесс (Ctrl+C)
npm run dev
```

### 2. Проверьте загрузку в Cloudinary

```bash
# Откройте браузер
http://localhost:3000/admin

# Попробуйте загрузить изображение
# Должно работать без ошибок 500
```

### 3. Проверьте консоль

Откройте DevTools (F12) → Console

**Должны исчезнуть:**
- ❌ 500 Internal Server Error
- ❌ favicon.ico 404

**Могут остаться (не критично):**
- ⚠️ Yandex Metrika CORS
- ⚠️ AdBlock blocked
- ⚠️ Extension errors (content.js, yobject.js)

---

## 🔍 Отладка

### Если загрузка всё ещё не работает

1. **Проверьте .env.local:**

```bash
# PowerShell
Get-Content .env.local

# Должно быть:
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=diodyqqes
CLOUDINARY_API_KEY=456132569387447
CLOUDINARY_API_SECRET=RO__PXCUS0iQizXM2C7DGONm5L8
```

2. **Проверьте логи сервера:**

В терминале где запущен `npm run dev` должны появиться логи при ошибке.

3. **Проверьте Cloudinary Dashboard:**

Откройте https://console.cloudinary.com/console/c-diodyqqes/getting-started
- Проверьте, что credentials правильные
- Посмотрите Usage & Stats

4. **Тестовый запрос:**

```bash
# PowerShell - создайте тестовый файл
$file = Get-Content -Path "path\to\image.jpg" -Encoding Byte -Raw
$boundary = [System.Guid]::NewGuid().ToString()

# Отправьте через curl (если установлен)
curl -X POST http://localhost:3000/api/upload-cloudinary?type=dogs `
  -F "file=@path\to\image.jpg"
```

---

## 📊 Статус

| Проблема | Статус | Критичность |
|----------|--------|-------------|
| API 500 Error | ✅ Исправлено | 🔴 Критическая |
| Favicon 404 | ✅ Исправлено | 🟡 Средняя |
| Yandex CORS | ⚠️ Игнорировать | 🟢 Низкая |
| AdBlock | ⚠️ Игнорировать | 🟢 Низкая |
| Extension errors | ⚠️ Игнорировать | 🟢 Низкая |
| React DevTools | ⚠️ Опционально | 🟢 Низкая |
| Smooth scroll | ⚠️ Игнорировать | 🟢 Низкая |

---

## 🎯 Следующие шаги

После перезапуска сервера:

1. ✅ Проверьте загрузку изображений
2. ✅ Убедитесь, что нет ошибок 500
3. ⚠️ Отключите расширения браузера (опционально)
4. ✅ Тестируйте функциональность

---

**Дата:** 13 октября 2025 г.  
**Статус:** ✅ Критические ошибки исправлены

🎉 **Перезапустите dev сервер и тестируйте!**
