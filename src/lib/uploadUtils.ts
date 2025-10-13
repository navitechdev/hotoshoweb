/**
 * Утилита для загрузки изображений на сервер
 * Поддерживает как локальную загрузку, так и Cloudinary
 */

export interface UploadResult {
  success: boolean;
  url?: string;
  filename?: string;
  size?: number;
  type?: string;
  error?: string;
  publicId?: string; // Cloudinary public ID
  secureUrl?: string; // Cloudinary secure URL
  width?: number;
  height?: number;
  format?: string;
  bytes?: number;
}

export type UploadProvider = 'local' | 'cloudinary';

export interface UploadOptions {
  provider?: UploadProvider;
  optimize?: boolean;
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
}

/**
 * Загрузка файла на сервер
 * @param file - Файл для загрузки
 * @param type - Тип файла (dogs, puppies, images)
 * @param options - Опции загрузки
 * @returns Promise с результатом загрузки
 */
export async function uploadImage(
  file: File,
  type: 'dogs' | 'puppies' | 'images' = 'images',
  options: UploadOptions = {}
): Promise<UploadResult> {
  try {
    const {
      provider = 'cloudinary', // По умолчанию используем Cloudinary
      optimize = true,
      maxWidth = 1920,
      maxHeight = 1080,
      quality = 0.85
    } = options;

    // Проверка размера файла (максимум 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      return {
        success: false,
        error: 'Файл слишком большой. Максимальный размер: 10MB',
      };
    }

    // Проверка типа файла
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      return {
        success: false,
        error: 'Неподдерживаемый формат файла. Разрешены: JPG, PNG, WebP, GIF',
      };
    }

    // Оптимизация изображения перед загрузкой (если требуется)
    let fileToUpload = file;
    if (optimize && provider === 'local') {
      try {
        fileToUpload = await optimizeImage(file, maxWidth, maxHeight, quality);
      } catch (error) {
        console.warn('Image optimization failed, using original:', error);
      }
    }

    // Создаём FormData
    const formData = new FormData();
    formData.append('file', fileToUpload);
    formData.append('type', type);

    // Выбираем endpoint в зависимости от провайдера
    const endpoint = provider === 'cloudinary' 
      ? `/api/upload-cloudinary?type=${type}` 
      : '/api/upload';

    // Отправляем на сервер
    const response = await fetch(endpoint, {
      method: 'POST',
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error || 'Ошибка загрузки файла',
      };
    }

    return result;
  } catch (error) {
    console.error('Upload error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Неизвестная ошибка',
    };
  }
}

/**
 * Загрузка в Cloudinary (упрощённый вызов)
 */
export async function uploadToCloudinary(
  file: File,
  type: 'dogs' | 'puppies' | 'images' = 'images'
): Promise<UploadResult> {
  return uploadImage(file, type, { provider: 'cloudinary' });
}

/**
 * Локальная загрузка (упрощённый вызов)
 */
export async function uploadLocal(
  file: File,
  type: 'dogs' | 'puppies' | 'images' = 'images'
): Promise<UploadResult> {
  return uploadImage(file, type, { provider: 'local', optimize: true });
}

/**
 * Конвертация Base64 в File объект
 * @param base64 - Base64 строка
 * @param filename - Имя файла
 * @returns File объект
 */
export function base64ToFile(base64: string, filename: string): File {
  // Извлекаем MIME тип и данные
  const arr = base64.split(',');
  const mimeMatch = arr[0].match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : 'image/jpeg';
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);

  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }

  return new File([u8arr], filename, { type: mime });
}

/**
 * Проверка является ли строка Base64 изображением
 * @param str - Строка для проверки
 * @returns true если это Base64 изображение
 */
export function isBase64Image(str: string): boolean {
  return str.startsWith('data:image/');
}

/**
 * Оптимизация изображения перед загрузкой (resize)
 * @param file - Исходный файл
 * @param maxWidth - Максимальная ширина
 * @param maxHeight - Максимальная высота
 * @param quality - Качество (0-1)
 * @returns Promise с оптимизированным файлом
 */
export async function optimizeImage(
  file: File,
  maxWidth: number = 1920,
  maxHeight: number = 1080,
  quality: number = 0.8
): Promise<File> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        // Вычисляем новые размеры с сохранением пропорций
        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Failed to get canvas context'));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error('Failed to create blob'));
              return;
            }

            const optimizedFile = new File([blob], file.name, {
              type: file.type,
              lastModified: Date.now(),
            });

            resolve(optimizedFile);
          },
          file.type,
          quality
        );
      };

      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = e.target?.result as string;
    };

    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}
