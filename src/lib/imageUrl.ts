/**
 * Утилита для работы с URL изображений
 * Автоматически определяет, нужно ли использовать Cloudinary
 * 
 * ВАЖНО: Этот модуль работает на клиенте, поэтому не импортирует cloudinary SDK
 */

const CLOUDINARY_CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'diodyqqes';

/**
 * Преобразует путь изображения в правильный URL
 * 
 * Логика:
 * - Если путь начинается с /uploads/ → Cloudinary
 * - Если путь начинается с /images/ → локальный (статика)
 * - Если путь начинается с https:// → используется как есть
 * 
 * @param imagePath - Путь к изображению
 * @param options - Опции трансформации Cloudinary
 */
export function getImageUrl(
  imagePath: string | null | undefined,
  options?: {
    width?: number;
    height?: number;
    crop?: 'fill' | 'fit' | 'scale';
    quality?: 'auto' | number | string;
    format?: 'jpg' | 'png' | 'webp';
  }
): string {
  // Fallback для пустых значений
  if (!imagePath) {
    return '/images/placeholder.jpg';
  }

  // Если уже полный URL (Cloudinary или другой CDN) - используем как есть
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }

  // Если начинается с /uploads/ - это динамическая загрузка, используем Cloudinary
  if (imagePath.startsWith('/uploads/')) {
    // Извлекаем тип и имя файла
    // Например: /uploads/dogs/filename.jpg -> kennel/dogs/filename
    const pathParts = imagePath.split('/').filter(Boolean); // ['uploads', 'dogs', 'filename.jpg']
    
    if (pathParts.length >= 3) {
      const type = pathParts[1]; // 'dogs', 'puppies', 'images'
      const filename = pathParts[2]; // 'filename.jpg'
      const filenameWithoutExt = filename.replace(/\.[^/.]+$/, ''); // убираем расширение
      
      // Формируем publicId для Cloudinary
      const publicId = `kennel/${type}/${filenameWithoutExt}`;
      
      // Строим URL вручную (без импорта cloudinary SDK)
      return buildCloudinaryUrl(publicId, options);
    }
  }

  // Статические изображения из /images/ - оставляем как есть
  if (imagePath.startsWith('/images/')) {
    return imagePath;
  }

  // Если путь относительный без /, добавляем /
  if (!imagePath.startsWith('/')) {
    return `/${imagePath}`;
  }

  return imagePath;
}

/**
 * Строит Cloudinary URL без использования SDK (для клиента)
 */
function buildCloudinaryUrl(
  publicId: string,
  options?: {
    width?: number;
    height?: number;
    crop?: 'fill' | 'fit' | 'scale';
    quality?: 'auto' | number | string;
    format?: 'jpg' | 'png' | 'webp';
  }
): string {
  const baseUrl = `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload`;
  
  // Формируем трансформации
  const transformations: string[] = [];
  
  if (options?.width) transformations.push(`w_${options.width}`);
  if (options?.height) transformations.push(`h_${options.height}`);
  if (options?.crop) transformations.push(`c_${options.crop}`);
  if (options?.quality) {
    const quality = options.quality === 'auto' ? 'auto:good' : options.quality;
    transformations.push(`q_${quality}`);
  } else {
    transformations.push('q_auto:good');
  }
  if (options?.format) transformations.push(`f_${options.format}`);
  
  // Собираем URL
  if (transformations.length > 0) {
    return `${baseUrl}/${transformations.join(',')}/${publicId}`;
  }
  
  return `${baseUrl}/${publicId}`;
}

/**
 * Проверяет, является ли изображение из Cloudinary
 */
export function isCloudinaryImage(imagePath: string | null | undefined): boolean {
  if (!imagePath) return false;
  
  return (
    imagePath.includes('cloudinary.com') ||
    imagePath.startsWith('/uploads/')
  );
}

/**
 * Получает responsive URLs для изображения
 */
export function getResponsiveImageUrls(imagePath: string | null | undefined) {
  if (!imagePath || !isCloudinaryImage(imagePath)) {
    // Для статических изображений возвращаем одинаковый URL
    const url = getImageUrl(imagePath);
    return {
      thumbnail: url,
      small: url,
      medium: url,
      large: url,
      full: url,
    };
  }

  // Для Cloudinary возвращаем разные размеры
  return {
    thumbnail: getImageUrl(imagePath, { width: 150, height: 150, quality: 'auto' }),
    small: getImageUrl(imagePath, { width: 400, height: 300, quality: 'auto' }),
    medium: getImageUrl(imagePath, { width: 800, height: 600, quality: 'auto' }),
    large: getImageUrl(imagePath, { width: 1200, height: 900, quality: 'auto' }),
    full: getImageUrl(imagePath, { width: 1920, height: 1080, quality: 'auto' }),
  };
}

/**
 * Преобразует старый URL в Cloudinary URL
 * Используется для миграции данных
 */
export function migrateImageUrl(oldPath: string): string {
  // Если уже Cloudinary - оставляем как есть
  if (oldPath.startsWith('https://res.cloudinary.com')) {
    return oldPath;
  }

  // Преобразуем /uploads/ пути в Cloudinary
  return getImageUrl(oldPath);
}
