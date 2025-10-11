# 🚀 Быстрый старт: Использование API и авторизации

## 📋 Содержание
1. [Запуск проекта](#запуск-проекта)
2. [Авторизация](#авторизация)
3. [Использование API](#использование-api)
4. [Админ-панель](#админ-панель)
5. [Примеры кода](#примеры-кода)

---

## Запуск проекта

```bash
# 1. Убедитесь, что база данных настроена
npm run db:migrate

# 2. Заполните тестовыми данными (если ещё не заполнено)
npm run db:seed

# 3. Запустите dev сервер
npm run dev
```

Откройте в браузере: http://localhost:3000

---

## Авторизация

### Учётные данные по умолчанию

```
Username: admin
Password: admin123
```

### Вход через API

**Запрос:**
```javascript
const response = await fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    username: 'admin',
    password: 'admin123'
  })
});

const result = await response.json();
console.log(result);
// {
//   success: true,
//   data: { userId: "...", username: "admin", role: "admin" }
// }
```

**Cookie автоматически устанавливается!**

### Проверка сессии

```javascript
const response = await fetch('/api/auth/session');
const result = await response.json();

if (result.authenticated) {
  console.log('Авторизован:', result.data.username);
} else {
  console.log('Не авторизован');
}
```

### Выход

```javascript
await fetch('/api/auth/logout', { method: 'POST' });
```

---

## Использование API

### Публичные endpoints (без авторизации)

#### Получить всех собак
```javascript
const response = await fetch('/api/dogs');
const { success, data } = await response.json();

console.log(data); // [{ id: 1, name: " ДРБ Лабримэ", ... }, ...]
```

#### Получить всех щенков
```javascript
const response = await fetch('/api/puppies');
const { success, data } = await response.json();
```

#### Получить изображения
```javascript
// Все изображения
const response = await fetch('/api/images');

// Только для секции "hero"
const response = await fetch('/api/images?section=hero');
```

#### Получить тексты
```javascript
// Все тексты
const response = await fetch('/api/texts');

// Только для секции "about"
const response = await fetch('/api/texts?section=about');
```

---

### Защищённые endpoints (требуют авторизацию)

⚠️ **Сначала нужно авторизоваться!** Cookie будет автоматически отправляться.

#### Добавить собаку

```javascript
// 1. Сначала авторизуемся
await fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username: 'admin', password: 'admin123' })
});

// 2. Добавляем собаку (cookie отправляется автоматически)
const response = await fetch('/api/dogs', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Новая собака',
    title: 'Чемпион',
    image: 'data:image/jpeg;base64,...', // или URL
    gender: 'male',
    age: '3 года'
  })
});

const { success, data } = await response.json();
console.log('Добавлена собака:', data);
```

#### Обновить собаку

```javascript
await fetch('/api/dogs', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    id: 1,
    name: 'Обновлённое имя',
    title: 'Новый титул',
    image: '...',
    gender: 'male',
    age: '4 года'
  })
});
```

#### Удалить собаку

```javascript
await fetch('/api/dogs?id=1', {
  method: 'DELETE'
});
```

---

## Админ-панель

### Использование нового DogEditor

```tsx
import DogEditorNew from '@/components/admin/DogEditorNew';
import { useState, useEffect } from 'react';

function AdminPage() {
  const [dogs, setDogs] = useState([]);
  
  const loadDogs = async () => {
    const res = await fetch('/api/dogs');
    const { success, data } = await res.json();
    if (success) setDogs(data);
  };
  
  useEffect(() => {
    loadDogs();
  }, []);
  
  return (
    <DogEditorNew 
      dogs={dogs} 
      onUpdate={loadDogs}
    />
  );
}
```

### Функции компонента

- ✅ **Добавление:** Форма с превью изображения
- ✅ **Редактирование:** Inline редактирование
- ✅ **Удаление:** С подтверждением
- ✅ **Загрузка:** Индикатор состояния
- ✅ **Ошибки:** Alert с описанием

---

## Примеры кода

### React Hook для собак

```typescript
// hooks/useDogs.ts
import { useState, useEffect } from 'react';

interface Dog {
  id: number;
  name: string;
  title: string;
  image: string;
  gender: string;
  age: string;
}

export function useDogs() {
  const [dogs, setDogs] = useState<Dog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDogs = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/dogs');
      const result = await response.json();
      
      if (result.success) {
        setDogs(result.data);
        setError(null);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Failed to load dogs');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDogs();
  }, []);

  return { dogs, loading, error, reload: loadDogs };
}

// Использование:
// const { dogs, loading, error, reload } = useDogs();
```

### Компонент с защитой авторизации

```typescript
// components/ProtectedRoute.tsx
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/auth/session');
      const result = await res.json();
      
      if (result.authenticated) {
        setIsAuth(true);
      } else {
        router.push('/admin/login');
      }
    } catch (error) {
      router.push('/admin/login');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Загрузка...</div>;
  if (!isAuth) return null;

  return <>{children}</>;
}

// Использование:
// <ProtectedRoute>
//   <AdminPanel />
// </ProtectedRoute>
```

### Форма входа

```typescript
// components/admin/LoginForm.tsx
import { useState } from 'react';
import { useRouter } from 'next/router';

export function LoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const result = await response.json();

      if (result.success) {
        router.push('/admin');
      } else {
        setError(result.error || 'Неверные учётные данные');
      }
    } catch (err) {
      setError('Ошибка подключения');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-6">Вход в админ-панель</h2>
      
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
          {error}
        </div>
      )}
      
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Username</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full px-3 py-2 border rounded"
          required
        />
      </div>
      
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-3 py-2 border rounded"
          required
        />
      </div>
      
      <button
        type="submit"
        disabled={loading}
        className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? 'Вход...' : 'Войти'}
      </button>
    </form>
  );
}
```

---

## 🔧 Troubleshooting

### Ошибка 401 Unauthorized

**Причина:** Не авторизованы или токен истёк

**Решение:**
```javascript
// Авторизуйтесь заново
await fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username: 'admin', password: 'admin123' })
});
```

### Cookie не отправляется

**Причина:** fetch по умолчанию не отправляет cookies

**Решение:** Добавьте `credentials: 'include'`
```javascript
fetch('/api/dogs', {
  credentials: 'include', // ← добавьте это
  method: 'POST',
  ...
});
```

### Ошибка CORS

**Причина:** Разные домены/порты

**Решение:** В Next.js это не должно быть проблемой, но если всё же возникает:
```javascript
// next.config.js
module.exports = {
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Credentials', value: 'true' },
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET,POST,PUT,DELETE,OPTIONS' },
        ],
      },
    ];
  },
};
```

---

## 📚 Дополнительная информация

- **Полный отчёт:** `AUTH_INTEGRATION_REPORT.md`
- **База данных:** `DATABASE_README.md`
- **Supabase настройка:** `SUPABASE_SUCCESS.md`

---

**Создано:** 9 октября 2025 г.  
**GitHub Copilot** 🤖
