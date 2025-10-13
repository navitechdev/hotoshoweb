import React, { useState } from 'react';
import { FaPlus, FaEdit, FaTrash, FaSave, FaTimes, FaSpinner, FaImage } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { uploadImage, optimizeImage } from '../../lib/uploadUtils';

export interface Section {
  id: string;
  page: string; // 'home' | 'about' | 'breed' | 'contact'
  sectionType: string; // 'hero' | 'feature' | 'stat' | 'story' | 'care-tip' | 'characteristic' | 'team-member' | 'contact-info'
  title: string;
  subtitle?: string;
  description?: string;
  content?: string; // JSON строка для сложных данных
  image?: string;
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

interface SectionEditorProps {
  sections: Section[];
  onUpdate: (sections: Section[]) => void;
}

const SectionEditor: React.FC<SectionEditorProps> = ({ sections, onUpdate }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Section>>({});
  const [isAdding, setIsAdding] = useState(false);
  const [selectedPage, setSelectedPage] = useState<string>('home');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const pages = ['home', 'about', 'breed', 'contact'];
  const sectionTypes = [
    'all',
    'hero',
    'feature',
    'stat',
    'story',
    'care-tip',
    'characteristic',
    'team-member',
    'contact-info'
  ];

  // Фильтрация секций
  const filteredSections = sections.filter(section => {
    const pageMatch = section.page === selectedPage;
    const typeMatch = selectedType === 'all' || section.sectionType === selectedType;
    return pageMatch && typeMatch;
  });

  // Обработка выбора файла с предпросмотром
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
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
      const result = await uploadImage(optimizedFile, 'images');
      
      if (result.success && result.url) {
        const sizeKB = result.size ? (result.size / 1024).toFixed(2) : '?';
        
        setEditForm({ ...editForm, image: result.url });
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
  };

  const handleEdit = (section: Section) => {
    setEditingId(section.id);
    setEditForm({ ...section });
    setIsAdding(false);
  };

  const handleSave = async () => {
    const toastId = toast.loading(isAdding ? 'Добавление секции...' : 'Сохранение...');
    
    try {
      if (isAdding) {
        const newSection: Section = {
          id: `section_${Date.now()}`,
          page: selectedPage,
          sectionType: editForm.sectionType || 'hero',
          title: editForm.title || '',
          subtitle: editForm.subtitle,
          description: editForm.description,
          content: editForm.content,
          image: editForm.image,
          order: sections.filter(s => s.page === selectedPage).length,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        onUpdate([...sections, newSection]);
        toast.success('Секция добавлена', { id: toastId });
      } else if (editingId) {
        const updatedSections = sections.map(section =>
          section.id === editingId
            ? { ...section, ...editForm, updatedAt: new Date().toISOString() }
            : section
        );
        onUpdate(updatedSections);
        toast.success('Секция обновлена', { id: toastId });
      }
      setEditingId(null);
      setEditForm({});
      setIsAdding(false);
    } catch (error) {
      toast.error('Ошибка при сохранении', { id: toastId });
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Удалить эту секцию?')) {
      onUpdate(sections.filter(section => section.id !== id));
      toast.success('Секция удалена');
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditForm({});
    setIsAdding(false);
    setImagePreview(null);
    setSelectedFile(null);
  };

  const handleAddNew = () => {
    setIsAdding(true);
    setEditForm({
      page: selectedPage,
      sectionType: 'hero',
      title: '',
      subtitle: '',
      description: '',
      content: '',
      image: '',
    });
  };

  const moveSection = (id: string, direction: 'up' | 'down') => {
    const index = filteredSections.findIndex(s => s.id === id);
    if (
      (direction === 'up' && index > 0) ||
      (direction === 'down' && index < filteredSections.length - 1)
    ) {
      const newSections = [...sections];
      const currentIndex = newSections.findIndex(s => s.id === id);
      const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;

      [newSections[currentIndex], newSections[targetIndex]] =
      [newSections[targetIndex], newSections[currentIndex]];

      // Обновляем order
      newSections.forEach((section, idx) => {
        if (section.page === selectedPage) {
          section.order = idx;
        }
      });

      onUpdate(newSections);
    }
  };

  return (
    <div className="space-y-6">
      {/* Фильтры */}
      <div className="bg-white p-4 rounded-lg shadow-sm">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex-1 min-w-[200px]">
            <label htmlFor="page-select" className="block text-sm font-medium text-gray-700 mb-1">
              Страница
            </label>
            <select
              id="page-select"
              value={selectedPage}
              onChange={(e) => setSelectedPage(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            >
              {pages.map(page => (
                <option key={page} value={page}>
                  {page === 'home' && 'Главная'}
                  {page === 'about' && 'О питомнике'}
                  {page === 'breed' && 'О породе'}
                  {page === 'contact' && 'Контакты'}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1 min-w-[200px]">
            <label htmlFor="type-select" className="block text-sm font-medium text-gray-700 mb-1">
              Тип секции
            </label>
            <select
              id="type-select"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            >
              {sectionTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' && 'Все'}
                  {type === 'hero' && 'Герой секция'}
                  {type === 'feature' && 'Преимущества'}
                  {type === 'stat' && 'Статистика'}
                  {type === 'care-tip' && 'Советы по уходу'}
                  {type === 'characteristic' && 'Характеристики'}
                  {type === 'team-member' && 'Команда'}
                  {type === 'contact-info' && 'Контактная информация'}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleAddNew}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors flex items-center gap-2 mt-6"
          >
            <FaPlus /> Добавить секцию
          </button>
        </div>
      </div>

      {/* Форма добавления/редактирования */}
      {(isAdding || editingId) && (
        <div className="bg-white p-6 rounded-lg shadow-md border-2 border-blue-500">
          <h3 className="text-lg font-semibold mb-4">
            {isAdding ? 'Добавить новую секцию' : 'Редактировать секцию'}
          </h3>

          <div className="space-y-4">
            <div>
              <label htmlFor="edit-section-type" className="block text-sm font-medium text-gray-700 mb-1">
                Тип секции
              </label>
              <select
                id="edit-section-type"
                value={editForm.sectionType || ''}
                onChange={(e) => setEditForm(prev => ({ ...prev, sectionType: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              >
                <option value="hero">Герой секция</option>
                <option value="feature">Преимущества</option>
                <option value="stat">Статистика</option>
                <option value="care-tip">Советы по уходу</option>
                <option value="characteristic">Характеристики</option>
                <option value="team-member">Команда</option>
                <option value="contact-info">Контактная информация</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Заголовок *
              </label>
              <input
                type="text"
                value={editForm.title || ''}
                onChange={(e) => setEditForm(prev => ({ ...prev, title: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                placeholder="Введите заголовок"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Подзаголовок
              </label>
              <input
                type="text"
                value={editForm.subtitle || ''}
                onChange={(e) => setEditForm(prev => ({ ...prev, subtitle: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                placeholder="Введите подзаголовок"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Описание
              </label>
              <textarea
                value={editForm.description || ''}
                onChange={(e) => setEditForm(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                rows={3}
                placeholder="Введите описание"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Контент (JSON)
              </label>
              <textarea
                value={editForm.content || ''}
                onChange={(e) => setEditForm(prev => ({ ...prev, content: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                rows={5}
                placeholder='{"key": "value"}'
              />
              <p className="text-xs text-gray-500 mt-1">
                Для сложных данных используйте JSON формат
              </p>
            </div>

            <div>
              <label htmlFor="edit-image" className="block text-sm font-medium text-gray-700 mb-1">
                Изображение
              </label>
              
              {/* Предпросмотр изображения */}
              {imagePreview && (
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
                        <button
                          onClick={handleImageUpload}
                          disabled={uploading}
                          className="px-3 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center gap-2 text-sm disabled:opacity-50"
                        >
                          {uploading ? (
                            <>
                              <FaSpinner className="animate-spin" />
                              Загрузка...
                            </>
                          ) : (
                            <>
                              <FaImage />
                              Загрузить
                            </>
                          )}
                        </button>
                        <button
                          onClick={handleCancelUpload}
                          disabled={uploading}
                          className="px-3 py-1.5 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors flex items-center gap-2 text-sm disabled:opacity-50"
                        >
                          <FaTimes />
                          Отмена
                        </button>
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
                    className="max-w-xs h-32 object-cover rounded-md shadow-md"
                  />
                  <p className="text-xs text-green-600 mt-1">✓ Изображение загружено</p>
                </div>
              )}
              
              {/* Input для выбора файла */}
              <input
                id="edit-image"
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                disabled={uploading}
              />
            </div>

            <div className="flex gap-2 pt-4">
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <FaSave /> Сохранить
              </button>
              <button
                onClick={handleCancel}
                className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors flex items-center gap-2"
              >
                <FaTimes /> Отмена
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Список секций */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">
          Секции страницы "{selectedPage}" ({filteredSections.length})
        </h3>

        {filteredSections.length === 0 ? (
          <div className="bg-white p-8 rounded-lg text-center text-gray-500">
            Секции не найдены. Добавьте новую секцию.
          </div>
        ) : (
          filteredSections.map((section, index) => (
            <div
              key={section.id}
              className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                      {section.sectionType}
                    </span>
                    <h4 className="font-semibold">{section.title}</h4>
                  </div>
                  {section.subtitle && (
                    <p className="text-sm text-gray-600 mb-1">{section.subtitle}</p>
                  )}
                  {section.description && (
                    <p className="text-sm text-gray-500 line-clamp-2">{section.description}</p>
                  )}
                  {section.image && (
                    <div className="mt-2">
                      <img
                        src={section.image}
                        alt={section.title}
                        className="w-20 h-20 object-cover rounded"
                      />
                    </div>
                  )}
                </div>

                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => moveSection(section.id, 'up')}
                    disabled={index === 0}
                    className="px-2 py-1 text-gray-600 hover:text-blue-600 disabled:opacity-30"
                    title="Вверх"
                    aria-label="Переместить вверх"
                  >
                    ▲
                  </button>
                  <button
                    onClick={() => moveSection(section.id, 'down')}
                    disabled={index === filteredSections.length - 1}
                    className="px-2 py-1 text-gray-600 hover:text-blue-600 disabled:opacity-30"
                    title="Вниз"
                    aria-label="Переместить вниз"
                  >
                    ▼
                  </button>
                  <button
                    onClick={() => handleEdit(section)}
                    className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                    aria-label="Редактировать секцию"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => handleDelete(section.id)}
                    className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                    aria-label="Удалить секцию"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SectionEditor;
