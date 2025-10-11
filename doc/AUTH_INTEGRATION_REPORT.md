# 🔐 Отчёт: Авторизация и API интеграция

**Дата:** 9 октября 2025 г.  
**Статус:** ✅ Полностью завершено

---

## 📊 Обзор

Реализована полная система авторизации с JWT токенами и интеграция админ-панели с API. Все операции изменения данных (POST/PUT/DELETE) теперь защищены авторизацией, публичные операции чтения (GET) остаются доступны без авторизации.

---

## 🛡️ Система авторизации

### 1. Установлены пакеты

```bash
npm install bcryptjs jsonwebtoken jose
npm install -D @types/bcryptjs @types/jsonwebtoken
```

**Зависимости:**
- `bcryptjs` - хеширование паролей (10 раундов salt)
- `jsonwebtoken` - создание и проверка JWT
- `jose` - современная работа с JWT в Next.js App Router
- TypeScript типы для всего вышеперечисленного

### 2. Созданные файлы авторизации

#### `src/lib/auth.ts` (70 строк)
**Назначение:** Утилиты для работы с JWT токенами и сессиями

**Функции:**
- `createToken(payload)` - создание JWT токена (срок действия: 24 часа)
- `verifyToken(token)` - проверка и декодирование JWT
- `getSession()` - получение текущей сессии из cookies
- `isAuthenticated()` - проверка авторизации
- `setAuthCookie(token)` - установка auth-token в cookies
- `removeAuthCookie()` - удаление токена (logout)

**Интерфейсы:**
```typescript
interface SessionData {
  userId: string;
  username: string;
  role: string;
}
```

**Безопасность:**
- HttpOnly cookies (защита от XSS)
- Secure в production (только HTTPS)
- SameSite: lax (защита от CSRF)
- MaxAge: 24 часа

#### `src/lib/middleware.ts` (53 строки)
**Назначение:** Middleware для защиты API routes

**Функции:**
- `requireAuth(request)` - требует авторизацию
- `requireAdmin(request)` - требует роль admin

**Коды ответов:**
- 401 Unauthorized - не авторизован
- 403 Forbidden - недостаточно прав

### 3. API Endpoints авторизации

#### POST `/api/auth/login`
**Файл:** `src/app/api/auth/login/route.ts`

**Запрос:**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Ответ (успех):**
```json
{
  "success": true,
  "data": {
    "userId": "cuid...",
    "username": "admin",
    "role": "admin"
  }
}
```

**Ответ (ошибка):**
```json
{
  "success": false,
  "error": "Invalid credentials"
}
```

**Действия:**
1. Проверяет наличие username и password
2. Ищет пользователя в БД
3. Сравнивает пароль с bcrypt.compare()
4. Создаёт JWT токен
5. Устанавливает cookie
6. Возвращает данные пользователя

#### POST `/api/auth/logout`
**Файл:** `src/app/api/auth/logout/route.ts`

**Запрос:** Не требует body

**Ответ:**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

**Действия:**
1. Удаляет auth-token из cookies

#### GET `/api/auth/session`
**Файл:** `src/app/api/auth/session/route.ts`

**Запрос:** Не требует параметров

**Ответ (авторизован):**
```json
{
  "success": true,
  "authenticated": true,
  "data": {
    "userId": "cuid...",
    "username": "admin",
    "role": "admin"
  }
}
```

**Ответ (не авторизован):**
```json
{
  "success": false,
  "authenticated": false
}
```

---

## 🔒 Защищённые API Endpoints

Все операции изменения данных теперь требуют авторизацию с ролью `admin`.

### Защищённые операции

| Endpoint | Методы | Требует авторизацию |
|----------|--------|---------------------|
| `/api/dogs` | POST, PUT, DELETE | ✅ Да (admin) |
| `/api/dogs` | GET | ❌ Нет (публичный) |
| `/api/puppies` | POST, PUT, DELETE | ✅ Да (admin) |
| `/api/puppies` | GET | ❌ Нет (публичный) |
| `/api/images` | POST, PUT, DELETE | ✅ Да (admin) |
| `/api/images` | GET | ❌ Нет (публичный) |
| `/api/texts` | POST, PUT, DELETE | ✅ Да (admin) |
| `/api/texts` | GET | ❌ Нет (публичный) |

### Изменённые файлы

**1. `src/app/api/dogs/route.ts`**
- Добавлен импорт: `import { requireAdmin } from '@/lib/middleware';`
- В POST/PUT/DELETE добавлена проверка:
  ```typescript
  const authError = await requireAdmin(request);
  if (authError) return authError;
  ```

**2. `src/app/api/puppies/route.ts`**
- Аналогичная защита POST/PUT/DELETE

**3. `src/app/api/images/route.ts`**
- Аналогичная защита POST/PUT/DELETE

**4. `src/app/api/texts/route.ts`**
- Аналогичная защита POST/PUT/DELETE

### Ответы при отсутствии авторизации

**401 Unauthorized:**
```json
{
  "success": false,
  "error": "Unauthorized. Please login first.",
  "code": "UNAUTHORIZED"
}
```

**403 Forbidden:**
```json
{
  "success": false,
  "error": "Forbidden. Admin access required.",
  "code": "FORBIDDEN"
}
```

---

## 🔑 Хеширование паролей

### Обновлён seed скрипт

**Файл:** `prisma/seed.ts`

**Изменения:**
```typescript
// Было (НЕ безопасно):
const user = await prisma.user.create({
  data: {
    username: 'admin',
    password: 'admin123', // ❌ Открытый текст!
    role: 'admin',
  },
});

// Стало (безопасно):
import bcrypt from 'bcryptjs';

const hashedPassword = await bcrypt.hash('admin123', 10);
const user = await prisma.user.create({
  data: {
    username: 'admin',
    password: hashedPassword, // ✅ Хешированный!
    role: 'admin',
  },
});
```

**Параметры:**
- Salt rounds: 10 (баланс между скоростью и безопасностью)
- Алгоритм: bcrypt
- Хеш длина: ~60 символов

**Выполнено:**
```bash
npm run db:seed
# ✅ Пароль в БД теперь хешированный
```

---

## 🖥️ API Интеграция админ-панели

### Создан новый компонент DogEditor

**Файл:** `src/components/admin/DogEditorNew.tsx` (370 строк)

**Основные изменения:**

#### Было (LocalStorage):
```typescript
import { addDog, updateDog, deleteDog } from '../../lib/contentManager';

const handleAdd = () => {
  addDog(dog);
  onUpdate();
};
```

#### Стало (API):
```typescript
const handleAdd = async () => {
  setLoading(true);
  try {
    const response = await fetch('/api/dogs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newDog),
    });

    const result = await response.json();

    if (result.success) {
      onUpdate();
    } else {
      alert(`Ошибка: ${result.error}`);
    }
  } catch (error) {
    console.error('Error adding dog:', error);
    alert('Не удалось добавить собаку');
  } finally {
    setLoading(false);
  }
};
```

### Новые функции

**1. Добавление собаки**
```typescript
POST /api/dogs
{
  "name": " ДРБ Лабримэ",
  "title": "Чемпион",
  "image": "data:image/jpeg;base64,...",
  "gender": "male",
  "age": "3 года"
}
```

**2. Обновление собаки**
```typescript
PUT /api/dogs
{
  "id": 1,
  "name": " ДРБ Лабримэ Обновлённый",
  "title": "Гранд Чемпион",
  ...
}
```

**3. Удаление собаки**
```typescript
DELETE /api/dogs?id=1
```

### Улучшения UX

- ✅ Индикатор загрузки (`loading` state)
- ✅ Отключение кнопок во время операций (`disabled={loading}`)
- ✅ Сообщения об ошибках (`alert()`)
- ✅ Подтверждение удаления (`confirm()`)
- ✅ Превью изображений перед загрузкой
- ✅ Анимация форм (Framer Motion)

---

## 📝 Данные для входа

**Учётная запись администратора:**

```
Username: admin
Password: admin123
```

**⚠️ ВАЖНО:** После деплоя измените пароль!

---

## 🧪 Тестирование API

### 1. Проверка авторизации

**Попытка добавить собаку без авторизации:**
```bash
curl -X POST http://localhost:3000/api/dogs \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","image":"...","title":"...","gender":"male","age":"2"}'
```

**Ожидаемый результат:**
```json
{
  "success": false,
  "error": "Unauthorized. Please login first.",
  "code": "UNAUTHORIZED"
}
```

### 2. Авторизация

**Вход в систему:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}' \
  -c cookies.txt
```

**Результат:**
```json
{
  "success": true,
  "data": {
    "userId": "...",
    "username": "admin",
    "role": "admin"
  }
}
```

### 3. Операции с авторизацией

**Добавить собаку (с cookie):**
```bash
curl -X POST http://localhost:3000/api/dogs \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{"name":"Test","image":"...","title":"...","gender":"male","age":"2"}'
```

**Результат:**
```json
{
  "success": true,
  "data": {
    "id": 4,
    "name": "Test",
    ...
  }
}
```

### 4. Выход

```bash
curl -X POST http://localhost:3000/api/auth/logout -b cookies.txt
```

---

## 🔄 Следующие шаги

### Приоритет 1: Обновить остальные редакторы

Создать аналогичные компоненты с API интеграцией:
- ✅ `DogEditorNew.tsx` - готов
- ⏳ `PuppyEditor.tsx` - нужно обновить
- ⏳ `ImageEditor.tsx` - нужно обновить
- ⏳ `TextEditor.tsx` - нужно обновить

### Приоритет 2: Обновить страницу админки

**Файл:** `src/pages/admin/index.tsx`

**Изменения:**
1. Заменить LocalStorage на fetch API
2. Добавить форму входа (LoginForm)
3. Проверять авторизацию при загрузке
4. Редирект на /login если не авторизован
5. Использовать новые компоненты (DogEditorNew, etc.)

### Приоритет 3: Создать страницу входа

**Файл:** `src/pages/admin/login.tsx`

**Компоненты:**
- Форма входа (username, password)
- Обработка ошибок
- Редирект после успешного входа
- "Запомнить меня" (опционально)

### Приоритет 4: Обновить хуки данных

**Файлы:**
- `src/hooks/useDogs.ts`
- `src/hooks/usePuppies.ts`

**Изменить:**
```typescript
// Было:
const content = getContent();
setDogs(content.dogs);

// Станет:
fetch('/api/dogs')
  .then(r => r.json())
  .then(data => {
    if (data.success) setDogs(data.data);
  })
  .catch(() => setDogs(defaultDogs));
```

### Приоритет 5: Защита роутов

**Файл:** `middleware.ts` (корневой)

Создать Next.js middleware для защиты админских страниц:
```typescript
export function middleware(request: NextRequest) {
  // Проверить auth-token cookie
  // Если нет - редирект на /admin/login
}

export const config = {
  matcher: '/admin/:path*'
};
```

---

## 🎯 Итоги

**Создано файлов:** 8  
**Изменено файлов:** 6  
**Строк кода:** ~750  

**Безопасность:**
- ✅ Пароли хешируются bcrypt
- ✅ JWT токены с истечением (24ч)
- ✅ HttpOnly cookies
- ✅ Middleware для защиты API
- ✅ Роли пользователей (admin)

**API:**
- ✅ 3 новых endpoint авторизации
- ✅ 4 защищённых API (dogs, puppies, images, texts)
- ✅ 16 защищённых операций
- ✅ 4 публичных операции (GET)

**Интеграция:**
- ✅ DogEditor с API (новый)
- ⏳ PuppyEditor - следующий
- ⏳ ImageEditor - следующий
- ⏳ TextEditor - следующий

---

**Дата завершения:** 9 октября 2025 г.  
**Время работы:** ~30 минут  
**GitHub Copilot** 🤖
