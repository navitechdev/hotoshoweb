import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEdit, FaSave, FaTimes, FaPlus, FaTrash } from 'react-icons/fa';
import Button from '../ui/Button';
import { getImageUrl } from '@/lib/imageUrl';

interface Puppy {
  id: number;
  name: string;
  gender: string;
  birthDate: string;
  available: boolean;
  image: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface PuppyEditorProps {
  puppies: Puppy[];
  onUpdate: () => void;
}

const PuppyEditor: React.FC<PuppyEditorProps> = ({ puppies, onUpdate }) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Partial<Puppy>>({});
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);
  const [newPuppy, setNewPuppy] = useState<Partial<Puppy>>({
    name: '',
    gender: 'male',
    birthDate: '',
    available: true,
    image: '',
    description: ''
  });

  // Функция для загрузки изображения
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, isEdit: boolean = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      if (isEdit) {
        setEditForm({ ...editForm, image: result });
      } else {
        setNewPuppy({ ...newPuppy, image: result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleEdit = (puppy: Puppy) => {
    setEditingId(puppy.id);
    setEditForm(puppy);
  };

  const handleSave = async (id: number) => {
    setLoading(true);
    try {
      const response = await fetch('/api/puppies', {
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
      console.error('Error updating puppy:', error);
      alert('Не удалось обновить щенка');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Вы уверены, что хотите удалить этого щенка?')) return;

    setLoading(true);
    try {
      const response = await fetch(`/api/puppies?id=${id}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (result.success) {
        onUpdate();
      } else {
        alert(`Ошибка: ${result.error}`);
      }
    } catch (error) {
      console.error('Error deleting puppy:', error);
      alert('Не удалось удалить щенка');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async () => {
    const hasAllRequiredFields = newPuppy.name && newPuppy.image && newPuppy.birthDate;

    if (!hasAllRequiredFields) {
      alert('Заполните обязательные поля: имя, фото и дата рождения');
      return;
    }    setLoading(true);
    try {
      const response = await fetch('/api/puppies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPuppy),
      });

      const result = await response.json();

      if (result.success) {
        setNewPuppy({
          name: '',
          gender: 'male',
          birthDate: '',
          available: true,
          image: '',
          description: ''
        });
        setIsAdding(false);
        onUpdate();
      } else {
        alert(`Ошибка: ${result.error}`);
      }
    } catch (error) {
      console.error('Error adding puppy:', error);
      alert('Не удалось добавить щенка');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold">Управление щенками</h3>
        <Button onClick={() => setIsAdding(!isAdding)} size="sm" disabled={loading}>
          {isAdding ? <FaTimes className="mr-2" /> : <FaPlus className="mr-2" />}
          {isAdding ? 'Отмена' : 'Добавить щенка'}
        </Button>
      </div>

      {isAdding && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-gray-50 p-4 rounded-lg border-2 border-dashed border-gray-300"
        >
          <h4 className="font-medium mb-3">Новый щенок</h4>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="new-puppy-name" className="block text-sm font-medium text-gray-700 mb-1">
                Имя *
              </label>
              <input
                id="new-puppy-name"
                type="text"
                value={newPuppy.name || ''}
                onChange={(e) => setNewPuppy({ ...newPuppy, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                placeholder="Имя щенка"
                disabled={loading}
              />
            </div>
            <div>
              <label htmlFor="new-puppy-birthdate" className="block text-sm font-medium text-gray-700 mb-1">
                Дата рождения *
              </label>
              <input
                id="new-puppy-birthdate"
                type="date"
                value={newPuppy.birthDate || ''}
                onChange={(e) => setNewPuppy({ ...newPuppy, birthDate: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                disabled={loading}
              />
            </div>
            <div>
              <label htmlFor="new-puppy-gender" className="block text-sm font-medium text-gray-700 mb-1">
                Пол
              </label>
              <select
                id="new-puppy-gender"
                value={newPuppy.gender || 'male'}
                onChange={(e) => setNewPuppy({ ...newPuppy, gender: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                disabled={loading}
              >
                <option value="male">Кобель</option>
                <option value="female">Сука</option>
              </select>
            </div>
            <div>
              <label htmlFor="new-puppy-available" className="block text-sm font-medium text-gray-700 mb-1">
                Доступен
              </label>
              <select
                id="new-puppy-available"
                value={newPuppy.available ? 'true' : 'false'}
                onChange={(e) => setNewPuppy({ ...newPuppy, available: e.target.value === 'true' })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                disabled={loading}
              >
                <option value="true">Да</option>
                <option value="false">Нет</option>
              </select>
            </div>
            <div className="col-span-2">
              <label htmlFor="new-puppy-description" className="block text-sm font-medium text-gray-700 mb-1">
                Описание
              </label>
              <textarea
                id="new-puppy-description"
                value={newPuppy.description || ''}
                onChange={(e) => setNewPuppy({ ...newPuppy, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                rows={3}
                placeholder="Описание щенка..."
                disabled={loading}
              />
            </div>
            <div className="col-span-2">
              <label htmlFor="new-puppy-image" className="block text-sm font-medium text-gray-700 mb-1">
                Фото щенка *
              </label>
              <input
                id="new-puppy-image"
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, false)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                disabled={loading}
              />
              {newPuppy.image && (
                <img src={getImageUrl(newPuppy.image)} alt="Preview" className="mt-2 h-32 object-cover rounded" />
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
        {puppies.map((puppy) => (
          <motion.div
            key={puppy.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white p-4 rounded-lg shadow-sm border"
          >
            {editingId === puppy.id ? (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor={`edit-puppy-name-${puppy.id}`} className="block text-sm font-medium text-gray-700 mb-1">Имя</label>
                  <input
                    id={`edit-puppy-name-${puppy.id}`}
                    type="text"
                    value={editForm.name || ''}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    disabled={loading}
                  />
                </div>
                <div>
                  <label htmlFor={`edit-puppy-birthdate-${puppy.id}`} className="block text-sm font-medium text-gray-700 mb-1">Дата рождения</label>
                  <input
                    id={`edit-puppy-birthdate-${puppy.id}`}
                    type="date"
                    value={editForm.birthDate || ''}
                    onChange={(e) => setEditForm({ ...editForm, birthDate: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    disabled={loading}
                  />
                </div>
                <div>
                  <label htmlFor={`edit-puppy-gender-${puppy.id}`} className="block text-sm font-medium text-gray-700 mb-1">Пол</label>
                  <select
                    id={`edit-puppy-gender-${puppy.id}`}
                    value={editForm.gender || 'male'}
                    onChange={(e) => setEditForm({ ...editForm, gender: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    disabled={loading}
                  >
                    <option value="male">Кобель</option>
                    <option value="female">Сука</option>
                  </select>
                </div>
                <div>
                  <label htmlFor={`edit-puppy-available-${puppy.id}`} className="block text-sm font-medium text-gray-700 mb-1">Доступен</label>
                  <select
                    id={`edit-puppy-available-${puppy.id}`}
                    value={editForm.available ? 'true' : 'false'}
                    onChange={(e) => setEditForm({ ...editForm, available: e.target.value === 'true' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    disabled={loading}
                  >
                    <option value="true">Да</option>
                    <option value="false">Нет</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label htmlFor={`edit-puppy-description-${puppy.id}`} className="block text-sm font-medium text-gray-700 mb-1">Описание</label>
                  <textarea
                    id={`edit-puppy-description-${puppy.id}`}
                    value={editForm.description || ''}
                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    rows={3}
                    disabled={loading}
                  />
                </div>
                <div className="col-span-2">
                  <label htmlFor={`edit-puppy-image-${puppy.id}`} className="block text-sm font-medium text-gray-700 mb-1">Фото</label>
                  <input
                    id={`edit-puppy-image-${puppy.id}`}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, true)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    disabled={loading}
                  />
                  {editForm.image && (
                    <img src={getImageUrl(editForm.image)} alt="Preview" className="mt-2 h-32 object-cover rounded" />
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
                  <Button onClick={() => handleSave(puppy.id)} size="sm" disabled={loading}>
                    <FaSave className="mr-2" />
                    {loading ? 'Сохранение...' : 'Сохранить'}
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <img src={getImageUrl(puppy.image)} alt={puppy.name} className="w-20 h-20 object-cover rounded" />
                <div className="flex-1">
                  <h4 className="font-medium">{puppy.name}</h4>
                  {puppy.description && <p className="text-sm text-gray-600">{puppy.description}</p>}
                  <p className="text-xs text-gray-500">
                    {puppy.gender === 'male' ? 'Кобель' : 'Сука'} • {new Date(puppy.birthDate).toLocaleDateString('ru-RU')}
                  </p>
                  <span className={`inline-block mt-1 px-2 py-1 text-xs rounded ${
                    puppy.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {puppy.available ? 'Доступен' : 'Продан'}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => handleEdit(puppy)} size="sm" variant="secondary" disabled={loading}>
                    <FaEdit />
                  </Button>
                  <Button
                    onClick={() => handleDelete(puppy.id)}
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

export default PuppyEditor;
