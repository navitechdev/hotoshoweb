import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEdit, FaSave, FaTimes, FaPlus, FaTrash, FaSpinner, FaImage } from 'react-icons/fa';
import toast from 'react-hot-toast';
import Button from '../ui/Button';
import { PuppyContent, addPuppy, updatePuppy, deletePuppy } from '../../lib/contentManager';
import { uploadImage, optimizeImage } from '../../lib/uploadUtils';

interface PuppyEditorProps {
  puppies: PuppyContent[];
  onUpdate: () => void;
}

const PuppyEditor: React.FC<PuppyEditorProps> = ({ puppies, onUpdate }) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Partial<PuppyContent>>({});
  const [isAdding, setIsAdding] = useState(false);
  const [newPuppy, setNewPuppy] = useState<Partial<PuppyContent>>({
    name: '',
    birthDate: '',
    gender: 'male',
    description: '',
    image: '',
    available: true,
    price: ''
  });
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);

  // Функция для выбора файла и создания превью
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>, isEdit: boolean = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Пожалуйста, выберите изображение');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error('Размер файла не должен превышать 10MB');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
      setSelectedFile(file);
      setIsEditMode(isEdit);
    };
    reader.readAsDataURL(file);
  };

  // Функция для загрузки изображения на сервер
  const handleImageUpload = async () => {
    if (!selectedFile) return;

    const toastId = toast.loading('Оптимизация изображения...');
    setUploading(true);

    try {
      const optimizedFile = await optimizeImage(selectedFile, 1920, 1080, 0.8);
      toast.loading('Загрузка на сервер...', { id: toastId });

      const result = await uploadImage(optimizedFile, 'puppies');

      if (result.success && result.url) {
        const sizeKB = result.size ? (result.size / 1024).toFixed(2) : '0';
        if (isEditMode) {
          setEditForm({ ...editForm, image: result.url });
        } else {
          setNewPuppy({ ...newPuppy, image: result.url });
        }
        toast.success(`Изображение загружено (${sizeKB} KB)`, { id: toastId });
        setImagePreview(null);
        setSelectedFile(null);
      } else {
        toast.error(result.error || 'Ошибка загрузки изображения', { id: toastId });
      }
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Не удалось загрузить изображение', { id: toastId });
    } finally {
      setUploading(false);
    }
  };

  // Функция для отмены загрузки
  const handleCancelUpload = () => {
    setImagePreview(null);
    setSelectedFile(null);
  };

  const handleEdit = (puppy: PuppyContent) => {
    setEditingId(puppy.id);
    setEditForm(puppy);
  };

  const handleSave = async (id: number) => {
    const toastId = toast.loading('Сохранение изменений...');
    
    try {
      updatePuppy(id, editForm);
      setEditingId(null);
      setEditForm({});
      onUpdate();
      toast.success('Щенок успешно обновлен', { id: toastId });
    } catch (error) {
      console.error('Save error:', error);
      toast.error('Ошибка при сохранении', { id: toastId });
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Вы уверены, что хотите удалить этого щенка?')) {
      const toastId = toast.loading('Удаление...');
      
      try {
        deletePuppy(id);
        onUpdate();
        toast.success('Щенок удален', { id: toastId });
      } catch (error) {
        console.error('Delete error:', error);
        toast.error('Ошибка при удалении', { id: toastId });
      }
    }
  };

  const handleAdd = async () => {
    if (!newPuppy.name || !newPuppy.image) {
      toast.error('Пожалуйста, заполните имя и загрузите изображение');
      return;
    }

    const toastId = toast.loading('Добавление щенка...');
    
    try {
      const puppy: PuppyContent = {
        id: Date.now(),
        name: newPuppy.name,
        birthDate: newPuppy.birthDate || '',
        gender: newPuppy.gender as 'male' | 'female',
        description: newPuppy.description || '',
        image: newPuppy.image,
        available: newPuppy.available !== undefined ? newPuppy.available : true,
        price: newPuppy.price || ''
      };
      addPuppy(puppy);
      setNewPuppy({ name: '', birthDate: '', gender: 'male', description: '', image: '', available: true, price: '' });
      setIsAdding(false);
      onUpdate();
      toast.success('Щенок успешно добавлен', { id: toastId });
    } catch (error) {
      console.error('Add error:', error);
      toast.error('Ошибка при добавлении щенка', { id: toastId });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold">Управление щенками</h3>
        <Button onClick={() => setIsAdding(!isAdding)} size="sm">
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
              <label htmlFor="puppy-name" className="block text-sm font-medium text-gray-700 mb-1">
                Имя *
              </label>
              <input
                id="puppy-name"
                type="text"
                value={newPuppy.name || ''}
                onChange={(e) => setNewPuppy({ ...newPuppy, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                placeholder="Имя щенка"
              />
            </div>
            <div>
              <label htmlFor="puppy-birthDate" className="block text-sm font-medium text-gray-700 mb-1">
                Дата рождения
              </label>
              <input
                id="puppy-birthDate"
                type="text"
                value={newPuppy.birthDate || ''}
                onChange={(e) => setNewPuppy({ ...newPuppy, birthDate: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                placeholder="01.01.2025"
              />
            </div>
            <div>
              <label htmlFor="puppy-gender" className="block text-sm font-medium text-gray-700 mb-1">
                Пол
              </label>
              <select
                id="puppy-gender"
                value={newPuppy.gender || 'male'}
                onChange={(e) => setNewPuppy({ ...newPuppy, gender: e.target.value as any })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="male">Кобель</option>
                <option value="female">Сука</option>
              </select>
            </div>
            <div>
              <label htmlFor="puppy-available" className="block text-sm font-medium text-gray-700 mb-1">
                Статус
              </label>
              <select
                id="puppy-available"
                value={newPuppy.available ? 'true' : 'false'}
                onChange={(e) => setNewPuppy({ ...newPuppy, available: e.target.value === 'true' })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="true">Доступен</option>
                <option value="false">Недоступен</option>
              </select>
            </div>
            <div className="col-span-2">
              <label htmlFor="puppy-price" className="block text-sm font-medium text-gray-700 mb-1">
                Цена
              </label>
              <input
                id="puppy-price"
                type="text"
                value={newPuppy.price || ''}
                onChange={(e) => setNewPuppy({ ...newPuppy, price: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                placeholder="50000 руб."
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Фото щенка *
              </label>
              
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
                        <Button onClick={handleImageUpload} size="sm" disabled={uploading}>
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

              <div className="space-y-2">
                <div>
                  <label htmlFor="puppy-upload-image" className="block text-sm text-gray-600 mb-1">
                    Загрузить файл
                  </label>
                  <input
                    id="puppy-upload-image"
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileSelect(e, false)}
                    className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-accent file:text-white hover:file:bg-accent-dark"
                    disabled={uploading}
                  />
                </div>
                <div>
                  <label htmlFor="puppy-image" className="block text-sm text-gray-600 mb-1">
                    Или введите URL
                  </label>
                  <input
                    id="puppy-image"
                    type="text"
                    value={newPuppy.image || ''}
                    onChange={(e) => setNewPuppy({ ...newPuppy, image: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="/images/puppy1.jpg"
                  />
                </div>
                {newPuppy.image && (
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-green-600 text-sm">✓ Изображение загружено</span>
                    <img src={newPuppy.image} alt="Preview" className="max-h-40 rounded-lg object-cover" />
                  </div>
                )}
              </div>
            </div>
            <div className="col-span-2">
              <label htmlFor="puppy-description" className="block text-sm font-medium text-gray-700 mb-1">
                Описание
              </label>
              <textarea
                id="puppy-description"
                value={newPuppy.description || ''}
                onChange={(e) => setNewPuppy({ ...newPuppy, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                rows={3}
                placeholder="Описание щенка..."
              />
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
        {puppies.map((puppy) => (
          <motion.div
            key={puppy.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white border border-gray-200 rounded-lg p-4"
          >
            {editingId === puppy.id ? (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor={`edit-name-${puppy.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                      Имя
                    </label>
                    <input
                      id={`edit-name-${puppy.id}`}
                      type="text"
                      value={editForm.name || ''}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label htmlFor={`edit-birthDate-${puppy.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                      Дата рождения
                    </label>
                    <input
                      id={`edit-birthDate-${puppy.id}`}
                      type="text"
                      value={editForm.birthDate || ''}
                      onChange={(e) => setEditForm({ ...editForm, birthDate: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label htmlFor={`edit-gender-${puppy.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                      Пол
                    </label>
                    <select
                      id={`edit-gender-${puppy.id}`}
                      value={editForm.gender || 'male'}
                      onChange={(e) => setEditForm({ ...editForm, gender: e.target.value as any })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="male">Кобель</option>
                      <option value="female">Сука</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor={`edit-available-${puppy.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                      Статус
                    </label>
                    <select
                      id={`edit-available-${puppy.id}`}
                      value={editForm.available ? 'true' : 'false'}
                      onChange={(e) => setEditForm({ ...editForm, available: e.target.value === 'true' })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="true">Доступен</option>
                      <option value="false">Недоступен</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label htmlFor={`edit-price-${puppy.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                      Цена
                    </label>
                    <input
                      id={`edit-price-${puppy.id}`}
                      type="text"
                      value={editForm.price || ''}
                      onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Фото щенка
                    </label>
                    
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
                              <Button onClick={handleImageUpload} size="sm" disabled={uploading}>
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

                    <div className="space-y-2">
                      <div>
                        <label htmlFor={`edit-upload-${puppy.id}`} className="block text-sm text-gray-600 mb-1">
                          Загрузить файл
                        </label>
                        <input
                          id={`edit-upload-${puppy.id}`}
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileSelect(e, true)}
                          className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-accent file:text-white hover:file:bg-accent-dark"
                          disabled={uploading}
                        />
                      </div>
                      <div>
                        <label htmlFor={`edit-image-${puppy.id}`} className="block text-sm text-gray-600 mb-1">
                          Или введите URL
                        </label>
                        <input
                          id={`edit-image-${puppy.id}`}
                          type="text"
                          value={editForm.image || ''}
                          onChange={(e) => setEditForm({ ...editForm, image: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      {editForm.image && (
                        <div className="mt-2 flex items-center gap-2">
                          <span className="text-green-600 text-sm">✓ Изображение загружено</span>
                          <img src={editForm.image} alt="Preview" className="max-h-40 rounded-lg object-cover" />
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="col-span-2">
                    <label htmlFor={`edit-description-${puppy.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                      Описание
                    </label>
                    <textarea
                      id={`edit-description-${puppy.id}`}
                      value={editForm.description || ''}
                      onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      rows={3}
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => handleSave(puppy.id)} size="sm" className="flex-1">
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
                  src={puppy.image}
                  alt={puppy.name}
                  className="w-full h-48 object-cover rounded-lg mb-3"
                />
                <h4 className="text-lg font-semibold mb-2">{puppy.name}</h4>
                <div className="space-y-1 text-sm text-gray-600 mb-3">
                  <p>Дата рождения: {puppy.birthDate}</p>
                  <p>Пол: {puppy.gender === 'male' ? 'Кобель' : 'Сука'}</p>
                  <p>Статус: {puppy.available ? 'Доступен' : 'Недоступен'}</p>
                  {puppy.price && <p>Цена: {puppy.price}</p>}
                  {puppy.description && <p className="mt-2">{puppy.description}</p>}
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => handleEdit(puppy)} size="sm" className="flex-1">
                    <FaEdit className="mr-1" /> Редактировать
                  </Button>
                  <Button
                    onClick={() => handleDelete(puppy.id)}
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

      {puppies.length === 0 && !isAdding && (
        <div className="text-center py-12 text-gray-500">
          <p>Нет добавленных щенков</p>
        </div>
      )}
    </div>
  );
};

export default PuppyEditor;
