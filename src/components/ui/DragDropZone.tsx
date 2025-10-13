import React, { useState, useCallback } from 'react';
import { FaCloudUploadAlt, FaFileImage } from 'react-icons/fa';

interface DragDropZoneProps {
  onFileSelect: (file: File) => void;
  accept?: string;
  maxSize?: number; // в байтах
  disabled?: boolean;
  preview?: string | null;
  fileName?: string;
}

export const DragDropZone: React.FC<DragDropZoneProps> = ({
  onFileSelect,
  accept = 'image/*',
  maxSize = 10 * 1024 * 1024, // 10MB по умолчанию
  disabled = false,
  preview = null,
  fileName = ''
}) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) {
      setIsDragging(true);
    }
  }, [disabled]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (disabled) return;

    const files = Array.from(e.dataTransfer.files);
    const file = files[0];

    if (!file) return;

    // Проверка типа файла
    if (accept && !file.type.match(accept.replace('*', '.*'))) {
      alert(`Пожалуйста, выберите файл типа: ${accept}`);
      return;
    }

    // Проверка размера
    if (file.size > maxSize) {
      alert(`Файл слишком большой. Максимальный размер: ${(maxSize / 1024 / 1024).toFixed(2)} MB`);
      return;
    }

    onFileSelect(file);
  }, [disabled, accept, maxSize, onFileSelect]);

  const handleFileInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  }, [onFileSelect]);

  return (
    <div
      className={`
        relative border-2 border-dashed rounded-lg p-8 text-center transition-all
        ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-gray-50'}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:border-blue-400 hover:bg-blue-50'}
      `}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {preview ? (
        <div className="space-y-4">
          <div className="flex justify-center">
            <img
              src={preview}
              alt="Preview"
              className="max-w-full max-h-48 rounded-lg shadow-md"
            />
          </div>
          {fileName && (
            <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
              <FaFileImage className="text-blue-500" />
              <span className="font-medium">{fileName}</span>
            </div>
          )}
          <p className="text-sm text-gray-500">
            Перетащите новое изображение для замены
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex justify-center">
            <FaCloudUploadAlt className="text-6xl text-gray-400" />
          </div>
          <div className="space-y-2">
            <p className="text-lg font-medium text-gray-700">
              {isDragging ? 'Отпустите файл здесь' : 'Перетащите изображение сюда'}
            </p>
            <p className="text-sm text-gray-500">
              или{' '}
              <label className="text-blue-500 hover:text-blue-600 cursor-pointer underline">
                выберите файл
                <input
                  type="file"
                  className="hidden"
                  accept={accept}
                  onChange={handleFileInputChange}
                  disabled={disabled}
                />
              </label>
            </p>
            <p className="text-xs text-gray-400">
              Максимальный размер: {(maxSize / 1024 / 1024).toFixed(0)} MB
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
