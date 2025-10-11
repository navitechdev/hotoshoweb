import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';
import Image from 'next/image';
import type { StaticImageData } from 'next/image';

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string | StaticImageData;
  alt: string;
  title?: string;
}

const ImageModal: React.FC<ImageModalProps> = ({ isOpen, onClose, imageUrl, alt, title }) => {
  // Закрытие по клавише Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Блокируем скролл страницы
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-90"
          onClick={onClose}
        >
          {/* Кнопка закрытия */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 text-white hover:text-accent transition-colors"
            aria-label="Закрыть"
          >
            <FaTimes size={32} />
          </button>

          {/* Заголовок */}
          {title && (
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="absolute top-4 left-4 right-16 z-10"
            >
              <h3 className="text-white text-xl md:text-2xl font-bold drop-shadow-lg">
                {title}
              </h3>
            </motion.div>
          )}

          {/* Изображение */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative max-w-7xl max-h-full"
            onClick={(e) => e.stopPropagation()}
          >
            {typeof imageUrl === 'string' ? (
              <img
                src={imageUrl}
                alt={alt}
                className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              />
            ) : (
              <div className="relative max-w-full max-h-[90vh]">
                <Image
                  src={imageUrl}
                  alt={alt}
                  className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
                  quality={100}
                  priority
                  style={{ width: 'auto', height: 'auto', maxWidth: '100%', maxHeight: '90vh' }}
                />
              </div>
            )}
          </motion.div>

          {/* Подсказка */}
          <div className="absolute bottom-4 text-white text-sm opacity-70">
            Нажмите ESC или кликните вне изображения для закрытия
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ImageModal;
