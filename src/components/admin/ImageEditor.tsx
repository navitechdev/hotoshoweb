import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaImage, FaTrash, FaEdit, FaSave, FaTimes } from 'react-icons/fa';
import Button from '../ui/Button';
import { ImageContent, updateImage, deleteImage, addImage } from '../../lib/contentManager';

interface ImageEditorProps {
  images: ImageContent[];
  section: string;
  onUpdate: () => void;
}

const ImageEditor: React.FC<ImageEditorProps> = ({ images, section, onUpdate }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<ImageContent>>({});
  const [isAdding, setIsAdding] = useState(false);
  const [newImage, setNewImage] = useState<Partial<ImageContent>>({
    section,
    url: '',
    alt: ''
  });

  const handleEdit = (image: ImageContent) => {
    setEditingId(image.id);
    setEditForm(image);
  };

  const handleSave = (id: string) => {
    updateImage(id, editForm);
    setEditingId(null);
    setEditForm({});
    onUpdate();
  };

  const handleDelete = (id: string) => {
    if (confirm('Вы уверены, что хотите удалить это изображение?')) {
      deleteImage(id);
      onUpdate();
    }
  };

  const handleAdd = () => {
    if (newImage.url && newImage.alt) {
      const image: ImageContent = {
        id: `img_${Date.now()}`,
        url: newImage.url,
        alt: newImage.alt,
        section
      };
      addImage(image);
      setNewImage({ section, url: '', alt: '' });
      setIsAdding(false);
      onUpdate();
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, isEdit: boolean = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Создаем URL для превью
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      if (isEdit) {
        setEditForm({ ...editForm, url: result });
      } else {
        setNewImage({ ...newImage, url: result });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold">Управление изображениями</h3>
        <Button onClick={() => setIsAdding(!isAdding)} size="sm">
          {isAdding ? <FaTimes className="mr-2" /> : <FaImage className="mr-2" />}
          {isAdding ? 'Отмена' : 'Добавить изображение'}
        </Button>
      </div>

      {isAdding && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-gray-50 p-4 rounded-lg border-2 border-dashed border-gray-300"
        >
          <h4 className="font-medium mb-3">Новое изображение</h4>
          <div className="space-y-3">
            <div>
              <label htmlFor="upload-image" className="block text-sm font-medium text-gray-700 mb-1">
                Загрузить файл
              </label>
              <input
                id="upload-image"
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, false)}
                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-accent file:text-white hover:file:bg-accent-dark"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Или введите URL
              </label>
              <input
                type="text"
                value={newImage.url || ''}
                onChange={(e) => setNewImage({ ...newImage, url: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                placeholder="/images/example.jpg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Описание (Alt текст)
              </label>
              <input
                type="text"
                value={newImage.alt || ''}
                onChange={(e) => setNewImage({ ...newImage, alt: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                placeholder="Описание изображения"
              />
            </div>
            {newImage.url && (
              <div className="mt-2">
                <img src={newImage.url} alt="Preview" className="max-h-40 rounded-lg" />
              </div>
            )}
            <Button onClick={handleAdd} size="sm" className="w-full">
              <FaSave className="mr-2" /> Добавить
            </Button>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {images.map((image) => (
          <motion.div
            key={image.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white border border-gray-200 rounded-lg p-4"
          >
            {editingId === image.id ? (
              <div className="space-y-3">
                <div>
                  <label htmlFor={`edit-upload-${image.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                    Загрузить новый файл
                  </label>
                  <input
                    id={`edit-upload-${image.id}`}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, true)}
                    className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-accent file:text-white hover:file:bg-accent-dark"
                  />
                </div>
                <div>
                  <label htmlFor={`edit-url-${image.id}`} className="block text-sm font-medium text-gray-700 mb-1">URL</label>
                  <input
                    id={`edit-url-${image.id}`}
                    type="text"
                    value={editForm.url || ''}
                    onChange={(e) => setEditForm({ ...editForm, url: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label htmlFor={`edit-alt-${image.id}`} className="block text-sm font-medium text-gray-700 mb-1">Alt текст</label>
                  <input
                    id={`edit-alt-${image.id}`}
                    type="text"
                    value={editForm.alt || ''}
                    onChange={(e) => setEditForm({ ...editForm, alt: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                {editForm.url && (
                  <img src={editForm.url} alt="Preview" className="max-h-40 rounded-lg" />
                )}
                <div className="flex gap-2">
                  <Button onClick={() => handleSave(image.id)} size="sm" className="flex-1">
                    <FaSave className="mr-1" /> Сохранить
                  </Button>
                  <Button
                    onClick={() => setEditingId(null)}
                    variant="outline"
                    size="sm"
                    className="flex-1"
                  >
                    Отмена
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-48 object-cover rounded-lg mb-3"
                />
                <p className="text-sm text-gray-600 mb-3">{image.alt}</p>
                <div className="flex gap-2">
                  <Button onClick={() => handleEdit(image)} size="sm" className="flex-1">
                    <FaEdit className="mr-1" /> Редактировать
                  </Button>
                  <Button
                    onClick={() => handleDelete(image.id)}
                    variant="outline"
                    size="sm"
                    className="text-red-600 hover:bg-red-50"
                  >
                    <FaTrash />
                  </Button>
                </div>
              </>
            )}
          </motion.div>
        ))}
      </div>

      {images.length === 0 && !isAdding && (
        <div className="text-center py-12 text-gray-500">
          <FaImage className="text-4xl mx-auto mb-2 opacity-50" />
          <p>Нет изображений в этой секции</p>
        </div>
      )}
    </div>
  );
};

export default ImageEditor;
