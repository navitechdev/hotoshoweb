import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaPaw, FaSearch, FaCalendarAlt, FaVenus, FaMars } from 'react-icons/fa';

// Components
import Button from '../components/ui/Button';
import ImageModal from '../components/ui/ImageModal';
// Content Manager
import { PuppyContent } from '../lib/contentManager';
// Hooks
import { usePuppies } from '../hooks/useContentData';
// Utils
import { getImageUrl } from '../lib/imageUrl';

// Mock data (резервные данные, если в админке ничего нет)
const defaultPuppies: PuppyContent[] = [
  {
    id: 1,
    name: 'Буян',
    gender: 'male',
    birthDate: '15.05.2023',
    price: 'Договорная',
    available: true,
    image: '/images/puppy1.jpg',
    description: 'Черно-подпалый',
  },
  {
    id: 2,
    name: 'Дари',
    gender: 'female',
    birthDate: '15.05.2023',
    price: 'Договорная',
    available: true,
    image: '/images/puppy2.jpg',
    description: 'Рыжий',
  },
];

const upcomingLitters = [
  {
    id: 1,
    expectedDate: 'Июль 2023',
    parents: { father: 'Гэсэр', mother: 'Сэсэг' },
    status: 'Ожидается',
  },
];

const Puppies: React.FC = () => {
  const puppies = usePuppies(defaultPuppies);
  const [activeTab, setActiveTab] = useState('available');
  const [searchTerm, setSearchTerm] = useState('');
  const [modalImage, setModalImage] = useState<{ url: string; alt: string } | null>(null);

  const handleImageClick = (imageUrl: string, puppyName: string) => {
    setModalImage({ url: imageUrl, alt: puppyName });
  };

  const closeModal = () => {
    setModalImage(null);
  };

  const filteredPuppies = puppies.filter(puppy =>
    puppy.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Наши щенки</h1>
          <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Здоровые, воспитанные щенки Хотошо
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-8">
          <button
            className={`py-4 px-6 font-medium text-sm border-b-2 ${
              activeTab === 'available' ? 'border-accent text-accent' : 'border-transparent text-gray-500'
            }`}
            onClick={() => setActiveTab('available')}
          >
            Доступные щенки
          </button>
          <button
            className={`py-4 px-6 font-medium text-sm border-b-2 ${
              activeTab === 'upcoming' ? 'border-accent text-accent' : 'border-transparent text-gray-500'
            }`}
            onClick={() => setActiveTab('upcoming')}
          >
            Планируемые помёты
          </button>
        </div>

        {activeTab === 'available' ? (
          <>
            {/* Search */}
            <div className="mb-8">
              <div className="relative max-w-md mx-auto">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
                  <FaSearch className="text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Поиск по кличке..."
                  className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Puppies Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {filteredPuppies.map((puppy) => (
                <motion.div
                  key={puppy.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div 
                    className="h-64 overflow-hidden cursor-pointer group relative"
                    onClick={() => handleImageClick(getImageUrl(puppy.image), puppy.name)}
                  >
                    <img
                      src={getImageUrl(puppy.image)}
                      alt={puppy.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    {/* Подсказка при наведении */}
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                      <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-medium">
                        🔍 Нажмите для увеличения
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{puppy.name}</h3>
                      <span className="flex items-center text-sm text-gray-600">
                        {puppy.gender === 'male' ? (
                          <FaMars className="text-blue-500 mr-1" />
                        ) : (
                          <FaVenus className="text-pink-500 mr-1" />
                        )}
                        {puppy.gender === 'male' ? 'Мальчик' : 'Девочка'}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 mb-4">
                      {puppy.description && <p>{puppy.description}</p>}
                      <p>Дата рождения: {puppy.birthDate}</p>
                      <p className="text-xs mt-1">Цена: {puppy.price}</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className={`text-sm font-medium ${puppy.available ? 'text-green-600' : 'text-red-600'}`}>
                        {puppy.available ? 'Доступен' : 'Зарезервирован'}
                      </span>
                      <Button as={Link} href={`/contact?puppy=${puppy.id}`} size="sm">
                        Забронировать
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        ) : (
          /* Upcoming Litters */
          <div className="max-w-3xl mx-auto">
            {upcomingLitters.map((litter) => (
              <div key={litter.id} className="bg-white p-6 rounded-xl shadow-md mb-6">
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-accent/10 rounded-full mr-4">
                    <FaPaw className="text-accent text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">Планируемый помёт</h3>
                    <p className="text-gray-600 flex items-center">
                      <FaCalendarAlt className="mr-2" />
                      Ожидаемая дата рождения: {litter.expectedDate}
                    </p>
                  </div>
                </div>
                <div className="pl-16">
                  <p className="mb-2">
                    <span className="font-medium">Родители:</span> {litter.parents.father} и {litter.parents.mother}
                  </p>
                  <p className="text-accent font-medium">Статус: {litter.status}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Заинтересованы в нашем щенке?</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Свяжитесь с нами, чтобы получить больше информации о доступных щенках или записаться в лист ожидания
          </p>
          <Button as={Link} href="/contact" size="lg">
            Связаться с нами
          </Button>
        </div>
      </div>

      {/* Модальное окно для просмотра изображения */}
      <ImageModal
        isOpen={modalImage !== null}
        onClose={closeModal}
        imageUrl={modalImage?.url || ''}
        alt={modalImage?.alt || ''}
      />
    </div>
  );
};

export default Puppies;
