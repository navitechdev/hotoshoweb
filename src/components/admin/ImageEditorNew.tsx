import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaImage, FaTrash, FaEdit, FaSave, FaTimes } from 'react-icons/fa';
import Button from '../ui/Button';
import { getImageUrl } from '@/lib/imageUrl';

interface Image {
  id: number;
  url: string;
  alt: string;
  section: string;
  createdAt?: string;
  updatedAt?: string;
}

interface ImageEditorProps {
  images: Image[];
  section: string;
  onUpdate: () => void;
}

const ImageEditor: React.FC<ImageEditorProps> = ({ images, section, onUpdate }) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Partial<Image>>({});
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);
  const [newImage, setNewImage] = useState<Partial<Image>>({
    section,
    url: '',
    alt: ''
  });

  const handleEdit = (image: Image) => {
    setEditingId(image.id);
    setEditForm(image);
  };

  const handleSave = async (id: number) => {
    setLoading(true);
    try {
      const response = await fetch('/api/images', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...editForm }),
      });

      const result = await response.json();

      if (result.success) {
        setEditingId(null);
        setEditForm({});
        onUpdate();
      } else {
        alert(`Ошибка: ${result.error}`);
      }
    } catch (error) {
      console.error('Error updating image:', error);
      alert('Не удалось обновить изображение');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Вы уверены, что хотите удалить это изображение?')) return;

    setLoading(true);
    try {
      const response = await fetch(`/api/images?id=${id}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (result.success) {
        onUpdate();
      } else {
        alert(`Ошибка: ${result.error}`);
      }
    } catch (error) {
      console.error('Error deleting image:', error);
      alert('Не удалось удалить изображение');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async () => {
    if (!newImage.url || !newImage.alt) {
      alert('Заполните все поля');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/images', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newImage, section }),
      });

      const result = await response.json();

      if (result.success) {
        setNewImage({ section, url: '', alt: '' });
        setIsAdding(false);
        onUpdate();
      } else {
        alert(`Ошибка: ${result.error}`);
      }
    } catch (error) {
      console.error('Error adding image:', error);
      alert('Не удалось добавить изображение');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, isEdit: boolean = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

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
        <Button onClick={() => setIsAdding(!isAdding)} size="sm" disabled={loading}>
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
                disabled={loading}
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
                disabled={loading}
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
                disabled={loading}
              />
            </div>
            {newImage.url && (
              <div className="mt-2">
                <img src={getImageUrl(newImage.url)} alt="Preview" className="max-h-40 rounded-lg" />
              </div>
            )}
            <div className="flex justify-end gap-2">
              <Button onClick={() => setIsAdding(false)} variant="secondary" size="sm" disabled={loading}>
                Отмена
              </Button>
              <Button onClick={handleAdd} size="sm" disabled={loading}>
                <FaSave className="mr-2" />
                {loading ? 'Сохранение...' : 'Добавить'}
              </Button>
            </div>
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
                    disabled={loading}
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
                    disabled={loading}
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
                    disabled={loading}
                  />
                </div>
                {editForm.url && (
                  <img src={getImageUrl(editForm.url)} alt="Preview" className="max-h-40 rounded-lg" />
                )}
                <div className="flex gap-2">
                  <Button onClick={() => handleSave(image.id)} size="sm" disabled={loading}>
                    <FaSave className="mr-1" /> {loading ? 'Сохранение...' : 'Сохранить'}
                  </Button>
                  <Button
                    onClick={() => {
                      setEditingId(null);
                      setEditForm({});
                    }}
                    variant="secondary"
                    size="sm"
                    disabled={loading}
                  >
                    Отмена
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <img src={getImageUrl(image.url)} alt={image.alt} className="w-full h-40 object-cover rounded-lg mb-3" />
                <p className="text-sm text-gray-600 mb-3">{image.alt}</p>
                <div className="flex gap-2">
                  <Button onClick={() => handleEdit(image)} size="sm" variant="secondary" disabled={loading}>
                    <FaEdit className="mr-1" /> Редактировать
                  </Button>
                  <Button onClick={() => handleDelete(image.id)} size="sm" variant="secondary" disabled={loading}>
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
          <p>Нет изображений в этой секции</p>
        </div>
      )}
    </div>
  );
};

export default ImageEditor;
