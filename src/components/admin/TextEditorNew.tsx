import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEdit, FaSave, FaTimes, FaPlus, FaTrash } from 'react-icons/fa';
import Button from '../ui/Button';

interface TextContent {
  id: number;
  text: string;
  type: 'heading' | 'paragraph' | 'description';
  section: string;
  createdAt?: string;
  updatedAt?: string;
}

interface TextEditorProps {
  texts: TextContent[];
  section: string;
  onUpdate: () => void;
}

const TextEditor: React.FC<TextEditorProps> = ({ texts, section, onUpdate }) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Partial<TextContent>>({});
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);
  const [newText, setNewText] = useState<Partial<TextContent>>({
    section,
    text: '',
    type: 'paragraph'
  });

  const handleEdit = (text: TextContent) => {
    setEditingId(text.id);
    setEditForm(text);
  };

  const handleSave = async (id: number) => {
    setLoading(true);
    try {
      const response = await fetch('/api/texts', {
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
      console.error('Error updating text:', error);
      alert('Не удалось обновить текст');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Вы уверены, что хотите удалить этот текст?')) return;

    setLoading(true);
    try {
      const response = await fetch(`/api/texts?id=${id}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (result.success) {
        onUpdate();
      } else {
        alert(`Ошибка: ${result.error}`);
      }
    } catch (error) {
      console.error('Error deleting text:', error);
      alert('Не удалось удалить текст');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async () => {
    if (!newText.text || !newText.type) {
      alert('Заполните все поля');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/texts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newText, section }),
      });

      const result = await response.json();

      if (result.success) {
        setNewText({ section, text: '', type: 'paragraph' });
        setIsAdding(false);
        onUpdate();
      } else {
        alert(`Ошибка: ${result.error}`);
      }
    } catch (error) {
      console.error('Error adding text:', error);
      alert('Не удалось добавить текст');
    } finally {
      setLoading(false);
    }
  };

  const getTextPreview = (text: string, type: string) => {
    const classes = {
      heading: 'text-2xl font-bold',
      paragraph: 'text-base',
      description: 'text-sm text-gray-600'
    };

    return <div className={classes[type as keyof typeof classes]}>{text}</div>;
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold">Управление текстом</h3>
        <Button onClick={() => setIsAdding(!isAdding)} size="sm" disabled={loading}>
          {isAdding ? <FaTimes className="mr-2" /> : <FaPlus className="mr-2" />}
          {isAdding ? 'Отмена' : 'Добавить текст'}
        </Button>
      </div>

      {isAdding && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-gray-50 p-4 rounded-lg border-2 border-dashed border-gray-300"
        >
          <h4 className="font-medium mb-3">Новый текстовый блок</h4>
          <div className="space-y-3">
            <div>
              <label htmlFor="text-type" className="block text-sm font-medium text-gray-700 mb-1">
                Тип текста
              </label>
              <select
                id="text-type"
                value={newText.type || 'paragraph'}
                onChange={(e) => setNewText({ ...newText, type: e.target.value as any })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                disabled={loading}
              >
                <option value="heading">Заголовок</option>
                <option value="paragraph">Параграф</option>
                <option value="description">Описание</option>
              </select>
            </div>
            <div>
              <label htmlFor="text-content" className="block text-sm font-medium text-gray-700 mb-1">
                Текст
              </label>
              <textarea
                id="text-content"
                value={newText.text || ''}
                onChange={(e) => setNewText({ ...newText, text: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                rows={4}
                placeholder="Введите текст..."
                disabled={loading}
              />
            </div>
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

      <div className="space-y-3">
        {texts.map((text) => (
          <motion.div
            key={text.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white border border-gray-200 rounded-lg p-4"
          >
            {editingId === text.id ? (
              <div className="space-y-3">
                <div>
                  <label htmlFor={`edit-type-${text.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                    Тип
                  </label>
                  <select
                    id={`edit-type-${text.id}`}
                    value={editForm.type || 'paragraph'}
                    onChange={(e) => setEditForm({ ...editForm, type: e.target.value as any })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    disabled={loading}
                  >
                    <option value="heading">Заголовок</option>
                    <option value="paragraph">Параграф</option>
                    <option value="description">Описание</option>
                  </select>
                </div>
                <div>
                  <label htmlFor={`edit-text-${text.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                    Текст
                  </label>
                  <textarea
                    id={`edit-text-${text.id}`}
                    value={editForm.text || ''}
                    onChange={(e) => setEditForm({ ...editForm, text: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    rows={4}
                    disabled={loading}
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => handleSave(text.id)} size="sm" disabled={loading}>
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
                <div className="mb-3">
                  <span className="inline-block px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded">
                    {text.type}
                  </span>
                </div>
                <div className="mb-3">
                  {getTextPreview(text.text, text.type)}
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => handleEdit(text)} size="sm" variant="secondary" disabled={loading}>
                    <FaEdit className="mr-1" /> Редактировать
                  </Button>
                  <Button onClick={() => handleDelete(text.id)} size="sm" variant="secondary" disabled={loading}>
                    <FaTrash />
                  </Button>
                </div>
              </>
            )}
          </motion.div>
        ))}
      </div>

      {texts.length === 0 && !isAdding && (
        <div className="text-center py-12 text-gray-500">
          <p>Нет текстовых блоков в этой секции</p>
        </div>
      )}
    </div>
  );
};

export default TextEditor;
