import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAdmin } from '@/lib/middleware';

// GET /api/dogs - получить всех собак (публичный доступ)
export async function GET() {
  try {
    const dogs = await prisma.dog.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ success: true, data: dogs });
  } catch (error) {
    console.error('Error fetching dogs:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch dogs' },
      { status: 500 }
    );
  }
}

// POST /api/dogs - добавить собаку (требует авторизацию)
export async function POST(request: NextRequest) {
  // Проверка авторизации
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const body = await request.json();
    const { name, title, image, gender, age } = body;

    // Валидация обязательных полей
    if (!name || !image || !gender) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: name, image, gender' },
        { status: 400 }
      );
    }

    const dog = await prisma.dog.create({
      data: { 
        name, 
        title: title || '', 
        image, 
        gender, 
        age: age || '' 
      },
    });

    return NextResponse.json({ success: true, data: dog }, { status: 201 });
  } catch (error) {
    console.error('Error creating dog:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create dog' },
      { status: 500 }
    );
  }
}

// PUT /api/dogs - обновить собаку (требует авторизацию)
export async function PUT(request: NextRequest) {
  // Проверка авторизации
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const body = await request.json();
    const { id, name, title, image, gender, age } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Dog ID is required' },
        { status: 400 }
      );
    }

    const dog = await prisma.dog.update({
      where: { id: Number(id) },
      data: { name, title, image, gender, age },
    });

    return NextResponse.json({ success: true, data: dog });
  } catch (error) {
    console.error('Error updating dog:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update dog' },
      { status: 500 }
    );
  }
}

// DELETE /api/dogs?id=123 (требует авторизацию)
export async function DELETE(request: NextRequest) {
  // Проверка авторизации
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Dog ID is required' },
        { status: 400 }
      );
    }

    await prisma.dog.delete({
      where: { id: Number(id) },
    });

    return NextResponse.json({ success: true, message: 'Dog deleted' });
  } catch (error) {
    console.error('Error deleting dog:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete dog' },
      { status: 500 }
    );
  }
}
