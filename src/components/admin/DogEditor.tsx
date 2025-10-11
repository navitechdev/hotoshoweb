import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEdit, FaSave, FaTimes, FaPlus, FaTrash } from 'react-icons/fa';
import Button from '../ui/Button';
import { DogContent, addDog, updateDog, deleteDog } from '../../lib/contentManager';

interface DogEditorProps {
  dogs: DogContent[];
  onUpdate: () => void;
}

const DogEditor: React.FC<DogEditorProps> = ({ dogs, onUpdate }) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Partial<DogContent>>({});
  const [isAdding, setIsAdding] = useState(false);
  const [newDog, setNewDog] = useState<Partial<DogContent>>({
    name: '',
    age: '',
    gender: 'male',
    title: '',
    image: ''
  });

  // Функция для загрузки изображения
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, isEdit: boolean = false, dogId?: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      if (isEdit && dogId !== undefined) {
        setEditForm(prev => ({ ...prev, image: result }));
      } else {
        setNewDog(prev => ({ ...prev, image: result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleEdit = (dog: DogContent) => {
    setEditingId(dog.id);
    setEditForm(dog);
  };

  const handleSave = (id: number) => {
    updateDog(id, editForm);
    setEditingId(null);
    setEditForm({});
    onUpdate();
  };

  const handleDelete = (id: number) => {
    if (confirm('Вы уверены, что хотите удалить эту собаку?')) {
      deleteDog(id);
      onUpdate();
    }
  };

  const handleAdd = () => {
    if (newDog.name && newDog.image) {
      const dog: DogContent = {
        id: Date.now(),
        name: newDog.name,
        age: newDog.age || '',
        gender: newDog.gender as 'male' | 'female',
        title: newDog.title || '',
        image: newDog.image
      };
      addDog(dog);
      setNewDog({ name: '', age: '', gender: 'male', title: '', image: '' });
      setIsAdding(false);
      onUpdate();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold">Управление собаками</h3>
        <Button onClick={() => setIsAdding(!isAdding)} size="sm">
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
              <label htmlFor="dog-name" className="block text-sm font-medium text-gray-700 mb-1">
                Имя *
              </label>
              <input
                id="dog-name"
                type="text"
                value={newDog.name || ''}
                onChange={(e) => setNewDog(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                placeholder="Имя собаки"
              />
            </div>
            <div>
              <label htmlFor="dog-age" className="block text-sm font-medium text-gray-700 mb-1">
                Возраст
              </label>
              <input
                id="dog-age"
                type="text"
                value={newDog.age || ''}
                onChange={(e) => setNewDog(prev => ({ ...prev, age: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                placeholder="2 года"
              />
            </div>
            <div>
              <label htmlFor="dog-gender" className="block text-sm font-medium text-gray-700 mb-1">
                Пол
              </label>
              <select
                id="dog-gender"
                value={newDog.gender || 'male'}
                onChange={(e) => setNewDog(prev => ({ ...prev, gender: e.target.value as any }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="male">Кобель</option>
                <option value="female">Сука</option>
              </select>
            </div>
            <div className="col-span-2">
              <label htmlFor="dog-title" className="block text-sm font-medium text-gray-700 mb-1">
                Титул
              </label>
              <input
                id="dog-title"
                type="text"
                value={newDog.title || ''}
                onChange={(e) => setNewDog(prev => ({ ...prev, title: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                placeholder="Чемпион..."
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Фото собаки *
              </label>
              <div className="space-y-2">
                <div>
                  <label htmlFor="dog-upload-image" className="block text-sm text-gray-600 mb-1">
                    Загрузить файл
                  </label>
                  <input
                    id="dog-upload-image"
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, false)}
                    className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-accent file:text-white hover:file:bg-accent-dark"
                  />
                </div>
                <div>
                  <label htmlFor="dog-image" className="block text-sm text-gray-600 mb-1">
                    Или введите URL
                  </label>
                  <input
                    id="dog-image"
                    type="text"
                    value={newDog.image || ''}
                    onChange={(e) => setNewDog(prev => ({ ...prev, image: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="/images/labrima.jpg"
                  />
                </div>
                {newDog.image && (
                  <div className="mt-2">
                    <img src={newDog.image} alt="Preview" className="max-h-40 rounded-lg object-cover" />
                  </div>
                )}
              </div>
            </div>
            <div className="col-span-2">
              <Button onClick={handleAdd} size="sm" className="w-full">
                <FaSave className="mr-2" /> Добавить
              </Button>
            </div>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {dogs.map((dog) => (
          <motion.div
            key={dog.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white border border-gray-200 rounded-lg p-4"
          >
            {editingId === dog.id ? (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor={`edit-name-${dog.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                      Имя
                    </label>
                    <input
                      id={`edit-name-${dog.id}`}
                      type="text"
                      value={editForm.name || ''}
                      onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label htmlFor={`edit-age-${dog.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                      Возраст
                    </label>
                    <input
                      id={`edit-age-${dog.id}`}
                      type="text"
                      value={editForm.age || ''}
                      onChange={(e) => setEditForm(prev => ({ ...prev, age: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label htmlFor={`edit-gender-${dog.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                      Пол
                    </label>
                    <select
                      id={`edit-gender-${dog.id}`}
                      value={editForm.gender || 'male'}
                      onChange={(e) => setEditForm(prev => ({ ...prev, gender: e.target.value as any }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="male">Кобель</option>
                      <option value="female">Сука</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label htmlFor={`edit-title-${dog.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                      Титул
                    </label>
                    <input
                      id={`edit-title-${dog.id}`}
                      type="text"
                      value={editForm.title || ''}
                      onChange={(e) => setEditForm(prev => ({ ...prev, title: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Фото собаки
                    </label>
                    <div className="space-y-2">
                      <div>
                        <label htmlFor={`edit-upload-${dog.id}`} className="block text-sm text-gray-600 mb-1">
                          Загрузить файл
                        </label>
                        <input
                          id={`edit-upload-${dog.id}`}
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, true, dog.id)}
                          className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-accent file:text-white hover:file:bg-accent-dark"
                        />
                      </div>
                      <div>
                        <label htmlFor={`edit-image-${dog.id}`} className="block text-sm text-gray-600 mb-1">
                          Или введите URL
                        </label>
                        <input
                          id={`edit-image-${dog.id}`}
                          type="text"
                          value={editForm.image || ''}
                          onChange={(e) => setEditForm(prev => ({ ...prev, image: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      {editForm.image && (
                        <div className="mt-2">
                          <img src={editForm.image} alt="Preview" className="max-h-40 rounded-lg object-cover" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => handleSave(dog.id)} size="sm" className="flex-1">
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
                  src={dog.image}
                  alt={dog.name}
                  className="w-full h-48 object-cover rounded-lg mb-3"
                />
                <h4 className="text-lg font-semibold mb-2">{dog.name}</h4>
                <div className="space-y-1 text-sm text-gray-600 mb-3">
                  <p>Возраст: {dog.age}</p>
                  <p>Пол: {dog.gender === 'male' ? 'Кобель' : 'Сука'}</p>
                  {dog.title && <p>Титул: {dog.title}</p>}
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => handleEdit(dog)} size="sm" className="flex-1">
                    <FaEdit className="mr-1" /> Редактировать
                  </Button>
                  <Button
                    onClick={() => handleDelete(dog.id)}
                    variant="outline"
                    size="sm"
                    className="flex-1 text-red-600 hover:bg-red-50"
                  >
                    <FaTrash className="mr-1" /> Удалить
                  </Button>
                </div>
              </>
            )}
          </motion.div>
        ))}
      </div>

      {dogs.length === 0 && !isAdding && (
        <div className="text-center py-12 text-gray-500">
          <p>Нет добавленных собак</p>
        </div>
      )}
    </div>
  );
};

export default DogEditor;
