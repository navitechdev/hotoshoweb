import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAdmin } from '@/lib/middleware';

// GET /api/puppies - получить всех щенков (публичный доступ)
export async function GET() {
  try {
    const puppies = await prisma.puppy.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ success: true, data: puppies });
  } catch (error) {
    console.error('Error fetching puppies:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch puppies' },
      { status: 500 }
    );
  }
}

// POST /api/puppies - добавить щенка (требует авторизацию)
export async function POST(request: NextRequest) {
  // Проверка авторизации
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const body = await request.json();
    const { name, birthDate, image, gender, price, available, description } = body;

    // Валидация
    if (!name || !birthDate || !image || !gender || !price || !description) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const puppy = await prisma.puppy.create({
      data: {
        name,
        birthDate,
        image,
        gender,
        price,
        available: available !== undefined ? available : true,
        description,
      },
    });

    return NextResponse.json({ success: true, data: puppy }, { status: 201 });
  } catch (error) {
    console.error('Error creating puppy:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create puppy' },
      { status: 500 }
    );
  }
}

// PUT /api/puppies - обновить щенка (требует авторизацию)
export async function PUT(request: NextRequest) {
  // Проверка авторизации
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const body = await request.json();
    const { id, name, birthDate, image, gender, price, available, description } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Puppy ID is required' },
        { status: 400 }
      );
    }

    const puppy = await prisma.puppy.update({
      where: { id: Number(id) },
      data: { name, birthDate, image, gender, price, available, description },
    });

    return NextResponse.json({ success: true, data: puppy });
  } catch (error) {
    console.error('Error updating puppy:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update puppy' },
      { status: 500 }
    );
  }
}

// DELETE /api/puppies?id=123 (требует авторизацию)
export async function DELETE(request: NextRequest) {
  // Проверка авторизации
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Puppy ID is required' },
        { status: 400 }
      );
    }

    await prisma.puppy.delete({
      where: { id: Number(id) },
    });

    return NextResponse.json({ success: true, message: 'Puppy deleted' });
  } catch (error) {
    console.error('Error deleting puppy:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete puppy' },
      { status: 500 }
    );
  }
}
