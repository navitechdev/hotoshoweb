import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from './src/lib/auth';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Защищаем все /admin страницы кроме /admin/login
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    // Получаем токен из cookies
    const token = request.cookies.get('auth-token')?.value;

    if (!token) {
      // Нет токена - редирект на логин
      const url = request.nextUrl.clone();
      url.pathname = '/admin/login';
      return NextResponse.redirect(url);
    }

    try {
      // Проверяем токен
      const payload = await verifyToken(token);
      
      if (!payload || payload.role !== 'admin') {
        // Невалидный токен или не админ - редирект на логин
        const url = request.nextUrl.clone();
        url.pathname = '/admin/login';
        return NextResponse.redirect(url);
      }

      // Токен валиден, пропускаем запрос
      return NextResponse.next();
    } catch (error) {
      // Ошибка проверки токена - редирект на логин
      const url = request.nextUrl.clone();
      url.pathname = '/admin/login';
      return NextResponse.redirect(url);
    }
  }

  // Для всех остальных страниц - пропускаем
  return NextResponse.next();
}

// Указываем, какие пути должны проверяться middleware
export const config = {
  matcher: [
    '/admin/:path*',
  ],
};
