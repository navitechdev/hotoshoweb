import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaImage, FaTrash, FaEdit, FaSave, FaTimes, FaSpinner } from 'react-icons/fa';
import toast from 'react-hot-toast';
import Button from '../ui/Button';
import { ImageContent, updateImage, deleteImage, addImage } from '../../lib/contentManager';
import { uploadImage, optimizeImage } from '../../lib/uploadUtils';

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

      const result = await uploadImage(optimizedFile, 'images');

      if (result.success && result.url) {
        const sizeKB = result.size ? (result.size / 1024).toFixed(2) : '0';
        if (isEditMode) {
          setEditForm({ ...editForm, url: result.url });
        } else {
          setNewImage({ ...newImage, url: result.url });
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

  const handleEdit = (image: ImageContent) => {
    setEditingId(image.id);
    setEditForm(image);
  };

  const handleSave = async (id: string) => {
    const toastId = toast.loading('Сохранение изменений...');
    
    try {
      updateImage(id, editForm);
      setEditingId(null);
      setEditForm({});
      onUpdate();
      toast.success('Изображение успешно обновлено', { id: toastId });
    } catch (error) {
      console.error('Save error:', error);
      toast.error('Ошибка при сохранении', { id: toastId });
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Вы уверены, что хотите удалить это изображение?')) {
      const toastId = toast.loading('Удаление...');
      
      try {
        deleteImage(id);
        onUpdate();
        toast.success('Изображение удалено', { id: toastId });
      } catch (error) {
        console.error('Delete error:', error);
        toast.error('Ошибка при удалении', { id: toastId });
      }
    }
  };

  const handleAdd = async () => {
    if (!newImage.url || !newImage.alt) {
      toast.error('Пожалуйста, загрузите изображение и заполните описание');
      return;
    }

    const toastId = toast.loading('Добавление изображения...');
    
    try {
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
      toast.success('Изображение успешно добавлено', { id: toastId });
    } catch (error) {
      console.error('Add error:', error);
      toast.error('Ошибка при добавлении изображения', { id: toastId });
    }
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

            <div>
              <label htmlFor="upload-image" className="block text-sm font-medium text-gray-700 mb-1">
                Загрузить файл
              </label>
              <input
                id="upload-image"
                type="file"
                accept="image/*"
                onChange={(e) => handleFileSelect(e, false)}
                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-accent file:text-white hover:file:bg-accent-dark"
                disabled={uploading}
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
              <div className="mt-2 flex items-center gap-2">
                <span className="text-green-600 text-sm">✓ Изображение загружено</span>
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

                <div>
                  <label htmlFor={`edit-upload-${image.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                    Загрузить новый файл
                  </label>
                  <input
                    id={`edit-upload-${image.id}`}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileSelect(e, true)}
                    className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-accent file:text-white hover:file:bg-accent-dark"
                    disabled={uploading}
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
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 text-sm">✓ Изображение загружено</span>
                    <img src={editForm.url} alt="Preview" className="max-h-40 rounded-lg" />
                  </div>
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
