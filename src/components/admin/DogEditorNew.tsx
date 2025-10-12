import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEdit, FaSave, FaTimes, FaPlus, FaTrash, FaSpinner } from 'react-icons/fa';
import Button from '../ui/Button';
import { uploadImage, optimizeImage } from '../../lib/uploadUtils';

interface Dog {
  id: number;
  name: string;
  title: string;
  image: string;
  gender: string;
  age?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface DogEditorProps {
  dogs: Dog[];
  onUpdate: () => void;
}

const DogEditor: React.FC<DogEditorProps> = ({ dogs, onUpdate }) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Partial<Dog>>({});
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [newDog, setNewDog] = useState<Partial<Dog>>({
    name: '',
    age: '',
    gender: 'male',
    title: '',
    image: ''
  });

  // Функция для загрузки изображения на сервер
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, isEdit: boolean = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      // Оптимизируем изображение перед загрузкой (resize до 1920x1080, качество 80%)
      const optimizedFile = await optimizeImage(file, 1920, 1080, 0.8);
      
      // Загружаем на сервер
      const result = await uploadImage(optimizedFile, 'dogs');
      
      if (result.success && result.url) {
        if (isEdit) {
          setEditForm({ ...editForm, image: result.url });
        } else {
          setNewDog({ ...newDog, image: result.url });
        }
        
        // Показываем уведомление об успешной загрузке
        const sizeKB = result.size ? (result.size / 1024).toFixed(2) : '?';
        console.log(`✅ Изображение загружено: ${result.filename} (${sizeKB} KB)`);
      } else {
        alert(`Ошибка загрузки: ${result.error || 'Неизвестная ошибка'}`);
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Не удалось загрузить изображение');
    } finally {
      setUploading(false);
    }
  };

  const handleEdit = (dog: Dog) => {
    setEditingId(dog.id);
    setEditForm(dog);
  };

  const handleSave = async (id: number) => {
    setLoading(true);
    try {
      const response = await fetch('/api/dogs', {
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
      console.error('Error updating dog:', error);
      alert('Не удалось обновить собаку');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Вы уверены, что хотите удалить эту собаку?')) return;

    setLoading(true);
    try {
      const response = await fetch(`/api/dogs?id=${id}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (result.success) {
        onUpdate();
      } else {
        alert(`Ошибка: ${result.error}`);
      }
    } catch (error) {
      console.error('Error deleting dog:', error);
      alert('Не удалось удалить собаку');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async () => {
    if (!newDog.name || !newDog.image) {
      alert('Заполните обязательные поля: имя и фото');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/dogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newDog),
      });

      const result = await response.json();

      if (result.success) {
        setNewDog({ name: '', age: '', gender: 'male', title: '', image: '' });
        setIsAdding(false);
        onUpdate();
      } else {
        alert(`Ошибка: ${result.error}`);
      }
    } catch (error) {
      console.error('Error adding dog:', error);
      alert('Не удалось добавить собаку');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold">Управление собаками</h3>
        <Button onClick={() => setIsAdding(!isAdding)} size="sm" disabled={loading}>
          {isAdding ? <FaTimes className="mr-2" /> : <FaPlus className="mr-2" />}
          {isAdding ? 'Отмена' : 'Добавить собаку'}
        </Button>
      </div>

      {isAdding && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-gray-50 p-4 rounded-lg border-2 border-dashed border-gray-300"
        >
          <h4 className="font-medium mb-3">Новая собака</h4>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="new-dog-name" className="block text-sm font-medium text-gray-700 mb-1">
                Имя *
              </label>
              <input
                id="new-dog-name"
                type="text"
                value={newDog.name || ''}
                onChange={(e) => setNewDog({ ...newDog, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                placeholder="Имя собаки"
                disabled={loading}
              />
            </div>
            <div>
              <label htmlFor="new-dog-age" className="block text-sm font-medium text-gray-700 mb-1">
                Возраст
              </label>
              <input
                id="new-dog-age"
                type="text"
                value={newDog.age || ''}
                onChange={(e) => setNewDog({ ...newDog, age: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                placeholder="2 года"
                disabled={loading}
              />
            </div>
            <div>
              <label htmlFor="new-dog-gender" className="block text-sm font-medium text-gray-700 mb-1">
                Пол
              </label>
              <select
                id="new-dog-gender"
                value={newDog.gender || 'male'}
                onChange={(e) => setNewDog({ ...newDog, gender: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                disabled={loading}
              >
                <option value="male">Кобель</option>
                <option value="female">Сука</option>
              </select>
            </div>
            <div className="col-span-2">
              <label htmlFor="new-dog-title" className="block text-sm font-medium text-gray-700 mb-1">
                Титул
              </label>
              <input
                id="new-dog-title"
                type="text"
                value={newDog.title || ''}
                onChange={(e) => setNewDog({ ...newDog, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                placeholder="Чемпион..."
                disabled={loading}
              />
            </div>
            <div className="col-span-2">
              <label htmlFor="new-dog-image" className="block text-sm font-medium text-gray-700 mb-1">
                Фото собаки *
              </label>
              <input
                id="new-dog-image"
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, false)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                disabled={loading || uploading}
              />
              {uploading && (
                <div className="flex items-center gap-2 mt-2 text-blue-600">
                  <FaSpinner className="animate-spin" />
                  <span className="text-sm">Загрузка изображения...</span>
                </div>
              )}
              {newDog.image && !uploading && (
                <img src={newDog.image} alt="Preview" className="mt-2 h-32 object-cover rounded" />
              )}
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button onClick={() => setIsAdding(false)} variant="secondary" size="sm" disabled={loading}>
              Отмена
            </Button>
            <Button onClick={handleAdd} size="sm" disabled={loading}>
              {loading ? 'Сохранение...' : 'Добавить'}
            </Button>
          </div>
        </motion.div>
      )}

      <div className="space-y-3">
        {dogs.map((dog) => (
          <motion.div
            key={dog.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white p-4 rounded-lg shadow-sm border"
          >
            {editingId === dog.id ? (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor={`edit-dog-name-${dog.id}`} className="block text-sm font-medium text-gray-700 mb-1">Имя</label>
                  <input
                    id={`edit-dog-name-${dog.id}`}
                    type="text"
                    value={editForm.name || ''}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    disabled={loading}
                  />
                </div>
                <div>
                  <label htmlFor={`edit-dog-age-${dog.id}`} className="block text-sm font-medium text-gray-700 mb-1">Возраст</label>
                  <input
                    id={`edit-dog-age-${dog.id}`}
                    type="text"
                    value={editForm.age || ''}
                    onChange={(e) => setEditForm({ ...editForm, age: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    disabled={loading}
                  />
                </div>
                <div>
                  <label htmlFor={`edit-dog-gender-${dog.id}`} className="block text-sm font-medium text-gray-700 mb-1">Пол</label>
                  <select
                    id={`edit-dog-gender-${dog.id}`}
                    value={editForm.gender || 'male'}
                    onChange={(e) => setEditForm({ ...editForm, gender: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    disabled={loading}
                  >
                    <option value="male">Кобель</option>
                    <option value="female">Сука</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label htmlFor={`edit-dog-title-${dog.id}`} className="block text-sm font-medium text-gray-700 mb-1">Титул</label>
                  <input
                    id={`edit-dog-title-${dog.id}`}
                    type="text"
                    value={editForm.title || ''}
                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    disabled={loading}
                  />
                </div>
                <div className="col-span-2">
                  <label htmlFor={`edit-dog-image-${dog.id}`} className="block text-sm font-medium text-gray-700 mb-1">Фото</label>
                  <input
                    id={`edit-dog-image-${dog.id}`}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, true)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    disabled={loading || uploading}
                  />
                  {uploading && (
                    <div className="flex items-center gap-2 mt-2 text-blue-600">
                      <FaSpinner className="animate-spin" />
                      <span className="text-sm">Загрузка изображения...</span>
                    </div>
                  )}
                  {editForm.image && !uploading && (
                    <img src={editForm.image} alt="Preview" className="mt-2 h-32 object-cover rounded" />
                  )}
                </div>
                <div className="col-span-2 flex justify-end gap-2">
                  <Button
                    onClick={() => {
                      setEditingId(null);
                      setEditForm({});
                    }}
                    variant="secondary"
                    size="sm"
                    disabled={loading}
                  >
                    <FaTimes className="mr-2" />
                    Отмена
                  </Button>
                  <Button onClick={() => handleSave(dog.id)} size="sm" disabled={loading}>
                    <FaSave className="mr-2" />
                    {loading ? 'Сохранение...' : 'Сохранить'}
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <img src={dog.image} alt={dog.name} className="w-20 h-20 object-cover rounded" />
                <div className="flex-1">
                  <h4 className="font-medium">{dog.name}</h4>
                  <p className="text-sm text-gray-600">{dog.title}</p>
                  <p className="text-xs text-gray-500">
                    {dog.gender === 'male' ? 'Кобель' : 'Сука'}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => handleEdit(dog)} size="sm" variant="secondary" disabled={loading}>
                    <FaEdit />
                  </Button>
                  <Button
                    onClick={() => handleDelete(dog.id)}
                    size="sm"
                    variant="secondary"
                    disabled={loading}
                  >
                    <FaTrash />
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default DogEditor;
