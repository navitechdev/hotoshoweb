import type { NextApiRequest, NextApiResponse } from 'next';
import formidable, { File } from 'formidable';
import fs from 'fs/promises';
import { uploadToCloudinary, type ImageType } from '@/lib/cloudinary';

export const config = {
  api: {
    bodyParser: false,
  },
};

interface CloudinaryApiResponse {
  success: boolean;
  url?: string;
  publicId?: string;
  secureUrl?: string;
  width?: number;
  height?: number;
  format?: string;
  bytes?: number;
  error?: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<CloudinaryApiResponse>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  try {
    // Парсинг формы
    const form = formidable({
      maxFileSize: 10 * 1024 * 1024, // 10MB
      keepExtensions: true,
    });

    // Используем promise-based подход
    const [fields, files] = await new Promise<[formidable.Fields, formidable.Files]>((resolve, reject) => {
      form.parse(req, (err, fields, files) => {
        if (err) reject(err);
        else resolve([fields, files]);
      });
    });

    // Получение файла
    const fileArray = files.file;
    if (!fileArray || fileArray.length === 0) {
      return res.status(400).json({ success: false, error: 'No file uploaded' });
    }

    const file = Array.isArray(fileArray) ? fileArray[0] : fileArray;

    // Получение типа изображения из query параметров
    const type = (req.query.type as ImageType) || 'images';

    // Чтение файла в буфер
    const fileBuffer = await fs.readFile(file.filepath);

    // Загрузка в Cloudinary
    const result = await uploadToCloudinary(fileBuffer, type);

    // Удаление временного файла
    try {
      await fs.unlink(file.filepath);
    } catch (unlinkError) {
      console.warn('Failed to delete temp file:', unlinkError);
    }

    if (!result.success) {
      return res.status(500).json(result);
    }

    // Возвращаем результат с url = secureUrl для совместимости
    return res.status(200).json({
      ...result,
      url: result.secureUrl || result.url // Приоритет HTTPS URL
    });

  } catch (error: any) {
    console.error('Upload error:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Upload failed'
    });
  }
}
