import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaFilter, FaSearch } from 'react-icons/fa';

// Components
import Button from '../components/ui/Button';
import ImageModal from '../components/ui/ImageModal';
import DogCard from '../components/cards/DogCard';
// Content Manager
import { DogContent } from '../lib/contentManager';
// Hooks
import { useDogs } from '../hooks/useContentData';

// Types
type Gender = 'male' | 'female';

// Mock data (резервные данные, если в админке ничего нет) (резервные данные, если в админке ничего нет)
const defaultDogs: DogContent[] = [
  {
    id: 1,
    name: ' ДРБ Лабримэ',
    title: 'Чемпион России , Чемпион Евразии, Победитель выставки Россия, Чемпион РКФ, Чемпион НКП',
    image: '/images/labrima.jpg',
    gender: 'male',
  },
  {
    id: 2,
    name: 'ДРБ Гохон-Сэнхэ',
    title: 'Чемпион мира 2016 года',
    image: '/images/gohon.jpg',
    gender: 'female',
  },
  {
    id: 3,
    name: 'ДРБ Даржа',
    title: 'Чемпион России, Чемпион РКФ',
    image: '/images/darja.jpg',
    gender: 'male',
  },
];

const Dogs: React.FC = () => {
  const dogs = useDogs(defaultDogs);
  const [filters, setFilters] = useState({
    gender: 'all',
    search: '',
  });
  const [showFilters, setShowFilters] = useState(false);

  const filteredDogs = dogs.filter(dog => {
    const matchesGender = filters.gender === 'all' || dog.gender === filters.gender;
    const matchesSearch = dog.name.toLowerCase().includes(filters.search.toLowerCase());
    return matchesGender && matchesSearch;
  });

  return (
    <div className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Наши собаки</h1>
          <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Познакомьтесь с нашими чемпионами - гордостью питомника «Наследие Бурятии»
          </p>
        </motion.div>

        {/* Search and Filter */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Поиск по кличке..."
                className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent"
                value={filters.search}
                onChange={(e) => setFilters({...filters, search: e.target.value})}
                aria-label="Поиск собак по кличке"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2"
            >
              <FaFilter /> Фильтры
            </Button>
          </div>

          {showFilters && (
            <div className="bg-white p-4 rounded-lg shadow-md mb-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="gender-filter" className="block text-sm font-medium text-gray-700 mb-1">Пол</label>
                  <select
                    id="gender-filter"
                    className="w-full p-2 border border-gray-300 rounded-lg"
                    value={filters.gender}
                    onChange={(e) => setFilters({...filters, gender: e.target.value})}
                    aria-label="Фильтр по полу собаки"
                  >
                    <option value="all">Все</option>
                    <option value="male">Кобели</option>
                    <option value="female">Суки</option>
                  </select>
                </div>
                {/* Add more filters as needed */}
              </div>
            </div>
          )}
        </div>

        {/* Dogs Grid */}
        {filteredDogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDogs.map((dog, index) => (
              <motion.div
                key={dog.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <DogCard {...dog} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <h3 className="text-xl font-medium text-gray-900 mb-2">Собаки не найдены</h3>
            <p className="text-gray-600 mb-6">Попробуйте изменить параметры поиска</p>
            <Button onClick={() => setFilters({ gender: 'all', search: '' })}>
              Сбросить фильтры
            </Button>
          </div>
        )}

        {/* CTA */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Интересует конкретная собака?</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Свяжитесь с нами для получения дополнительной информации о наших собаках и планировании встречи
          </p>
          <Button as={Link} href="/contact" size="lg">
            Связаться с нами
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Dogs;
