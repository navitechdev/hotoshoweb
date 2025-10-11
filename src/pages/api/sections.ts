import { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    if (req.method === 'GET') {
      // Получить все секции или секции по странице
      const { page } = req.query;
      
      const where = page && typeof page === 'string' ? { page } : {};
      
      const sections = await prisma.section.findMany({
        where,
        orderBy: { order: 'asc' },
      });

      return res.status(200).json({ success: true, data: sections });
    }

    if (req.method === 'POST') {
      // Создать новую секцию
      const sectionData = req.body;

      const section = await prisma.section.create({
        data: {
          page: sectionData.page,
          sectionType: sectionData.sectionType,
          title: sectionData.title,
          subtitle: sectionData.subtitle || null,
          description: sectionData.description || null,
          content: sectionData.content || null,
          image: sectionData.image || null,
          order: sectionData.order || 0,
        },
      });

      return res.status(201).json({ success: true, data: section });
    }

    if (req.method === 'PUT') {
      // Обновить секцию
      const { id, ...updateData } = req.body;

      if (!id) {
        return res.status(400).json({ success: false, error: 'ID is required' });
      }

      const section = await prisma.section.update({
        where: { id },
        data: {
          ...updateData,
          updatedAt: new Date(),
        },
      });

      return res.status(200).json({ success: true, data: section });
    }

    if (req.method === 'DELETE') {
      // Удалить секцию
      const { id } = req.query;

      if (!id || typeof id !== 'string') {
        return res.status(400).json({ success: false, error: 'ID is required' });
      }

      await prisma.section.delete({
        where: { id },
      });

      return res.status(200).json({ success: true, message: 'Section deleted' });
    }

    return res.status(405).json({ success: false, error: 'Method not allowed' });
  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Internal server error' 
    });
  }
}
