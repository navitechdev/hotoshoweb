import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEdit, FaSave, FaTimes, FaPlus, FaTrash, FaSpinner, FaImage } from 'react-icons/fa';
import toast from 'react-hot-toast';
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
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [newDog, setNewDog] = useState<Partial<Dog>>({
    name: '',
    age: '',
    gender: 'male',
    title: '',
    image: ''
  });

  // Обработка выбора файла с предпросмотром
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>, isEdit: boolean = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Проверка типа файла
    if (!file.type.startsWith('image/')) {
      toast.error('Пожалуйста, выберите изображение');
      return;
    }

    // Проверка размера файла (10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('Размер файла не должен превышать 10MB');
      return;
    }

    // Создаем предпросмотр
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
      setSelectedFile(file);
      setIsEditMode(isEdit);
    };
    reader.readAsDataURL(file);
  };

  // Загрузка изображения на сервер
  const handleImageUpload = async () => {
    if (!selectedFile) return;

    const toastId = toast.loading('Оптимизация изображения...');
    setUploading(true);

    try {
      // Оптимизируем изображение
      const optimizedFile = await optimizeImage(selectedFile, 1920, 1080, 0.8);

      toast.loading('Загрузка на сервер...', { id: toastId });

      // Загружаем на сервер
      const result = await uploadImage(optimizedFile, 'dogs');

      if (result.success && result.url) {
        const sizeKB = result.size ? (result.size / 1024).toFixed(2) : '?';

        if (isEditMode) {
          setEditForm({ ...editForm, image: result.url });
        } else {
          setNewDog({ ...newDog, image: result.url });
        }

        toast.success(`Изображение загружено (${sizeKB} KB)`, { id: toastId });

        // Очищаем предпросмотр
        setImagePreview(null);
        setSelectedFile(null);
      } else {
        toast.error(result.error || 'Ошибка загрузки', { id: toastId });
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      toast.error('Не удалось загрузить изображение', { id: toastId });
    } finally {
      setUploading(false);
    }
  };

  // Отмена загрузки изображения
  const handleCancelUpload = () => {
    setImagePreview(null);
    setSelectedFile(null);
    setIsEditMode(false);
  };

  const handleEdit = (dog: Dog) => {
    setEditingId(dog.id);
    setEditForm(dog);
  };

  const handleSave = async (id: number) => {
    const toastId = toast.loading('Сохранение...');
    setLoading(true);

    try {
      const response = await fetch('/api/dogs', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...editForm }),
      });

      const result = await response.json();

      if (result.success) {
        toast.success('Собака успешно обновлена', { id: toastId });
        setEditingId(null);
        setEditForm({});
        onUpdate();
      } else {
        toast.error(result.error || 'Ошибка сохранения', { id: toastId });
      }
    } catch (error) {
      console.error('Error updating dog:', error);
      toast.error('Не удалось обновить собаку', { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Вы уверены, что хотите удалить эту собаку?')) return;

    const toastId = toast.loading('Удаление...');
    setLoading(true);

    try {
      const response = await fetch(`/api/dogs?id=${id}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (result.success) {
        toast.success('Собака удалена', { id: toastId });
        onUpdate();
      } else {
        toast.error(result.error || 'Ошибка удаления', { id: toastId });
      }
    } catch (error) {
      console.error('Error deleting dog:', error);
      toast.error('Не удалось удалить собаку', { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async () => {
    if (!newDog.name || !newDog.image) {
      toast.error('Заполните обязательные поля: имя и фото');
      return;
    }

    const toastId = toast.loading('Добавление собаки...');
    setLoading(true);

    try {
      const response = await fetch('/api/dogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newDog),
      });

      const result = await response.json();

      if (result.success) {
        toast.success('Собака успешно добавлена', { id: toastId });
        setNewDog({ name: '', age: '', gender: 'male', title: '', image: '' });
        setIsAdding(false);
        onUpdate();
      } else {
        toast.error(result.error || 'Ошибка добавления', { id: toastId });
      }
    } catch (error) {
      console.error('Error adding dog:', error);
      toast.error('Не удалось добавить собаку', { id: toastId });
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

              {/* Предпросмотр изображения */}
              {imagePreview && !isEditMode && (
                <div className="mb-3 p-4 bg-gray-50 rounded-lg border-2 border-dashed border-blue-300">
                  <div className="flex items-start gap-4">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-32 h-32 object-cover rounded-lg shadow-md"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-700 mb-2">Предпросмотр</p>
                      <p className="text-xs text-gray-500 mb-3">
                        {selectedFile?.name} ({(selectedFile!.size / 1024).toFixed(2)} KB)
                      </p>
                      <div className="flex gap-2">
                        <Button
                          onClick={handleImageUpload}
                          size="sm"
                          disabled={uploading}
                        >
                          {uploading ? (
                            <>
                              <FaSpinner className="animate-spin mr-2" />
                              Загрузка...
                            </>
                          ) : (
                            <>
                              <FaImage className="mr-2" />
                              Загрузить
                            </>
                          )}
                        </Button>
                        <Button
                          onClick={handleCancelUpload}
                          variant="secondary"
                          size="sm"
                          disabled={uploading}
                        >
                          <FaTimes className="mr-2" />
                          Отмена
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Загруженное изображение */}
              {newDog.image && !imagePreview && (
                <div className="mb-3">
                  <img
                    src={newDog.image}
                    alt="Uploaded"
                    className="h-32 object-cover rounded-lg shadow-md"
                  />
                  <p className="text-xs text-green-600 mt-1">✓ Изображение загружено</p>
                </div>
              )}

              {/* Input для выбора файла */}
              <input
                id="new-dog-image"
                type="file"
                accept="image/*"
                onChange={(e) => handleFileSelect(e, false)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                disabled={loading || uploading}
              />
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
                  
                  {/* Предпросмотр изображения для редактирования */}
                  {imagePreview && isEditMode && (
                    <div className="mb-3 p-4 bg-gray-50 rounded-lg border-2 border-dashed border-blue-300">
                      <div className="flex items-start gap-4">
                        <img 
                          src={imagePreview} 
                          alt="Preview" 
                          className="w-32 h-32 object-cover rounded-lg shadow-md"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-700 mb-2">Предпросмотр</p>
                          <p className="text-xs text-gray-500 mb-3">
                            {selectedFile?.name} ({(selectedFile!.size / 1024).toFixed(2)} KB)
                          </p>
                          <div className="flex gap-2">
                            <Button 
                              onClick={handleImageUpload} 
                              size="sm"
                              disabled={uploading}
                            >
                              {uploading ? (
                                <>
                                  <FaSpinner className="animate-spin mr-2" />
                                  Загрузка...
                                </>
                              ) : (
                                <>
                                  <FaImage className="mr-2" />
                                  Загрузить
                                </>
                              )}
                            </Button>
                            <Button 
                              onClick={handleCancelUpload} 
                              variant="secondary" 
                              size="sm"
                              disabled={uploading}
                            >
                              <FaTimes className="mr-2" />
                              Отмена
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Текущее изображение */}
                  {editForm.image && !imagePreview && (
                    <div className="mb-3">
                      <img 
                        src={editForm.image} 
                        alt="Current" 
                        className="h-32 object-cover rounded-lg shadow-md" 
                      />
                    </div>
                  )}
                  
                  {/* Input для выбора нового файла */}
                  <input
                    id={`edit-dog-image-${dog.id}`}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileSelect(e, true)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    disabled={loading || uploading}
                  />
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
