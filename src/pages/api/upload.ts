import { NextApiRequest, NextApiResponse } from 'next';
// @ts-ignore - formidable не имеет официальных типов
import formidable from 'formidable';
import fs from 'fs';
import path from 'path';

// Типы для formidable
interface FormidableFile {
  filepath: string;
  originalFilename?: string;
  mimetype?: string;
  size: number;
}

interface FormidableFields {
  [key: string]: string[];
}

interface FormidableFiles {
  [key: string]: FormidableFile[];
}

// Отключаем встроенный парсер body для работы с formidable
export const config = {
  api: {
    bodyParser: false,
  },
};

// Функция для проверки авторизации (простая проверка)
const isAuthenticated = (req: NextApiRequest): boolean => {
  // Проверяем наличие session cookie или token
  const cookies = req.cookies;
  return !!cookies.session; // Вернёт true если есть session cookie
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Только POST запросы
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Проверка авторизации
  if (!isAuthenticated(req)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');

    // Создаём парсер formidable
    const form = formidable({
      uploadDir,
      keepExtensions: true,
      maxFileSize: 10 * 1024 * 1024, // 10MB максимум
      filename: (name: string, ext: string, part: any) => {
        // Генерируем уникальное имя файла
        const timestamp = Date.now();
        const randomString = Math.random().toString(36).substring(2, 15);
        const cleanName = part.originalFilename
          ?.replace(/[^a-zA-Z0-9-_\.]/g, '')
          .toLowerCase() || 'file';
        return `${cleanName}-${timestamp}-${randomString}${ext}`;
      },
    });

    // Парсим форму
    const [fields, files] = await form.parse(req) as [FormidableFields, FormidableFiles];

    // Получаем загруженный файл
    const uploadedFile = files.file?.[0];
    if (!uploadedFile) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Получаем тип (dogs, puppies, images)
    const type = fields.type?.[0] || 'images';
    const validTypes = ['dogs', 'puppies', 'images'];
    const folderType = validTypes.includes(type) ? type : 'images';

    // Создаём папку если не существует
    const targetDir = path.join(uploadDir, folderType);
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    // Перемещаем файл в нужную папку
    const finalPath = path.join(targetDir, path.basename(uploadedFile.filepath));
    fs.renameSync(uploadedFile.filepath, finalPath);

    // Формируем публичный URL
    const publicUrl = `/uploads/${folderType}/${path.basename(finalPath)}`;

    return res.status(200).json({
      success: true,
      url: publicUrl,
      filename: path.basename(finalPath),
      size: uploadedFile.size,
      type: uploadedFile.mimetype,
    });
  } catch (error) {
    console.error('Upload error:', error);
    return res.status(500).json({
      error: 'Upload failed',
      details: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}
