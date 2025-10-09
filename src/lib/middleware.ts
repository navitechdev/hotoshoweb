import { NextRequest, NextResponse } from 'next/server';
import { getSession } from './auth';

/**
 * Middleware для защиты API endpoints
 * Проверяет наличие валидной сессии
 */
export async function requireAuth(request: NextRequest): Promise<NextResponse | null> {
  const session = await getSession();

  if (!session) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Unauthorized. Please login first.',
        code: 'UNAUTHORIZED'
      },
      { status: 401 }
    );
  }

  return null; // null означает, что проверка пройдена
}

/**
 * Middleware для проверки роли администратора
 */
export async function requireAdmin(request: NextRequest): Promise<NextResponse | null> {
  const session = await getSession();

  if (!session) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Unauthorized. Please login first.',
        code: 'UNAUTHORIZED'
      },
      { status: 401 }
    );
  }

  if (session.role !== 'admin') {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Forbidden. Admin access required.',
        code: 'FORBIDDEN'
      },
      { status: 403 }
    );
  }

  return null;
}
