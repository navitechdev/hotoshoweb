import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAdmin } from '@/lib/middleware';

// GET /api/texts - получить все тексты или по секции (публичный доступ)
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const section = searchParams.get('section');

    const texts = await prisma.textContent.findMany({
      where: section ? { section } : {},
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ success: true, data: texts });
  } catch (error) {
    console.error('Error fetching texts:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch texts' },
      { status: 500 }
    );
  }
}

// POST /api/texts - добавить текстовый контент (требует авторизацию)
export async function POST(request: NextRequest) {
  // Проверка авторизации
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const body = await request.json();
    const { text, section, type } = body;

    if (!text || !section || !type) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const textContent = await prisma.textContent.create({
      data: { text, section, type },
    });

    return NextResponse.json({ success: true, data: textContent }, { status: 201 });
  } catch (error) {
    console.error('Error creating text:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create text' },
      { status: 500 }
    );
  }
}

// PUT /api/texts - обновить текстовый контент (требует авторизацию)
export async function PUT(request: NextRequest) {
  // Проверка авторизации
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const body = await request.json();
    const { id, text, section, type } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Text ID is required' },
        { status: 400 }
      );
    }

    const textContent = await prisma.textContent.update({
      where: { id },
      data: { text, section, type },
    });

    return NextResponse.json({ success: true, data: textContent });
  } catch (error) {
    console.error('Error updating text:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update text' },
      { status: 500 }
    );
  }
}

// DELETE /api/texts?id=xxx (требует авторизацию)
export async function DELETE(request: NextRequest) {
  // Проверка авторизации
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Text ID is required' },
        { status: 400 }
      );
    }

    await prisma.textContent.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: 'Text deleted' });
  } catch (error) {
    console.error('Error deleting text:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete text' },
      { status: 500 }
    );
  }
}
