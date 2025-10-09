import { useState, useEffect } from 'react';
import { DogContent, PuppyContent } from '../lib/contentManager';

/**
 * Хук для загрузки данных собак из API
 * Автоматически обновляется при изменении данных
 */
export const useDogs = (defaultDogs: DogContent[] = []): DogContent[] => {
  const [dogs, setDogs] = useState<DogContent[]>(defaultDogs);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDogs = async () => {
      try {
        const response = await fetch('/api/dogs');
        const data = await response.json();
        
        if (data.success && data.data && data.data.length > 0) {
          setDogs(data.data);
        } else {
          setDogs(defaultDogs);
        }
      } catch (error) {
        console.error('Error loading dogs:', error);
        setDogs(defaultDogs);
      } finally {
        setLoading(false);
      }
    };

    loadDogs();

    // Обновление при событиях обновления контента
    const handleContentUpdate = () => {
      loadDogs();
    };

    window.addEventListener('contentUpdated', handleContentUpdate);

    return () => {
      window.removeEventListener('contentUpdated', handleContentUpdate);
    };
  }, []);

  return dogs;
};

/**
 * Хук для загрузки данных щенков из API
 * Автоматически обновляется при изменении данных
 */
export const usePuppies = (defaultPuppies: PuppyContent[] = []): PuppyContent[] => {
  const [puppies, setPuppies] = useState<PuppyContent[]>(defaultPuppies);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPuppies = async () => {
      try {
        const response = await fetch('/api/puppies');
        const data = await response.json();
        
        if (data.success && data.data && data.data.length > 0) {
          setPuppies(data.data);
        } else {
          setPuppies(defaultPuppies);
        }
      } catch (error) {
        console.error('Error loading puppies:', error);
        setPuppies(defaultPuppies);
      } finally {
        setLoading(false);
      }
    };

    loadPuppies();

    // Обновление при событиях обновления контента
    const handleContentUpdate = () => {
      loadPuppies();
    };

    window.addEventListener('contentUpdated', handleContentUpdate);

    return () => {
      window.removeEventListener('contentUpdated', handleContentUpdate);
    };
  }, []);

  return puppies;
};
