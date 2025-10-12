import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { FaImages, FaFont, FaDog, FaPaw, FaSignOutAlt, FaLayerGroup } from 'react-icons/fa';
import Button from '../../components/ui/Button';
import ImageEditor from '../../components/admin/ImageEditorNew';
import TextEditor from '../../components/admin/TextEditorNew';
import DogEditor from '../../components/admin/DogEditorNew';
import PuppyEditor from '../../components/admin/PuppyEditorNew';
import SectionEditor, { Section } from '../../components/admin/SectionEditor';

interface Dog {
  id: number;
  name: string;
  title: string;
  image: string;
  gender: string;
  age?: string;
}

interface Puppy {
  id: number;
  name: string;
  gender: string;
  birthDate: string;
  available: boolean;
  image: string;
  description?: string;
}

interface Image {
  id: number;
  url: string;
  alt: string;
  section: string;
}

interface TextContent {
  id: number;
  text: string;
  type: 'heading' | 'paragraph' | 'description';
  section: string;
}

const AdminPanel: React.FC = () => {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'sections' | 'images' | 'texts' | 'dogs' | 'puppies'>('sections');
  const [dogs, setDogs] = useState<Dog[]>([]);
  const [puppies, setPuppies] = useState<Puppy[]>([]);
  const [images, setImages] = useState<Image[]>([]);
  const [texts, setTexts] = useState<TextContent[]>([]);
  const [sections, setSections] = useState<Section[]>([]);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/session');
      const data = await response.json();

      if (data.success && data.authenticated) {
        setIsAuthenticated(true);
        loadAllData();
      } else {
        router.push('/admin/login');
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      router.push('/admin/login');
    } finally {
      setLoading(false);
    }
  };

  const loadAllData = async () => {
    await Promise.all([
      loadData('/api/dogs', setDogs),
      loadData('/api/puppies', setPuppies),
      loadData('/api/images', setImages),
      loadData('/api/texts', setTexts),
      loadData('/api/sections', setSections)
    ]);
  };

  // Универсальная функция загрузки данных
  const loadData = async <T,>(endpoint: string, setter: React.Dispatch<React.SetStateAction<T[]>>) => {
    try {
      const response = await fetch(endpoint);
      const data = await response.json();
      if (data.success) {
        setter(data.data);
      }
    } catch (error) {
      console.error(`Error loading data from ${endpoint}:`, error);
    }
  };

  // Функции-обертки для обратной совместимости
  const loadDogs = () => loadData('/api/dogs', setDogs);
  const loadPuppies = () => loadData('/api/puppies', setPuppies);
  const loadImages = () => loadData('/api/images', setImages);
  const loadTexts = () => loadData('/api/texts', setTexts);
  const loadSections = () => loadData('/api/sections', setSections);

  const handleUpdateSections = async (updatedSections: Section[]) => {
    // Сохраняем все секции через API
    try {
      // Удаляем все секции и создаем заново (упрощенный подход)
      for (const section of updatedSections) {
        if (section.id.startsWith('section_')) {
          // Новая секция
          await fetch('/api/sections', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(section),
          });
        } else {
          // Обновление существующей
          await fetch('/api/sections', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(section),
          });
        }
      }
      
      // Перезагружаем данные
      await loadSections();
    } catch (error) {
      console.error('Error updating sections:', error);
      alert('Ошибка при сохранении секций');
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/admin/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto"></div>
          <p className="mt-4 text-gray-600">Загрузка...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Редирект на логин происходит в checkAuth
  }

  const tabs = [
    { id: 'sections' as const, label: 'Секции страниц', icon: FaLayerGroup },
    { id: 'images' as const, label: 'Изображения', icon: FaImages },
    { id: 'texts' as const, label: 'Тексты', icon: FaFont },
    { id: 'dogs' as const, label: 'Собаки', icon: FaDog },
    { id: 'puppies' as const, label: 'Щенки', icon: FaPaw },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900">Панель управления</h1>
            <Button onClick={handleLogout} variant="outline" size="sm">
              <FaSignOutAlt className="mr-2" /> Выйти
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8" aria-label="Tabs">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2
                    ${
                      activeTab === tab.id
                        ? 'border-amber-600 text-amber-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }
                  `}
                >
                  <Icon />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'sections' && (
            <SectionEditor
              sections={sections}
              onUpdate={handleUpdateSections}
            />
          )}
          {activeTab === 'images' && (
            <ImageEditor
              images={images}
              section="all"
              onUpdate={loadImages}
            />
          )}
          {activeTab === 'texts' && (
            <TextEditor
              texts={texts}
              section="all"
              onUpdate={loadTexts}
            />
          )}
          {activeTab === 'dogs' && (
            <DogEditor
              dogs={dogs}
              onUpdate={loadDogs}
            />
          )}
          {activeTab === 'puppies' && (
            <PuppyEditor
              puppies={puppies}
              onUpdate={loadPuppies}
            />
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default AdminPanel;
