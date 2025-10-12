// Content Manager для управления контентом сайта
export interface ImageContent {
  id: string;
  url: string;
  alt: string;
  section: string;
}

export interface TextContent {
  id: string;
  text: string;
  section: string;
  type: 'heading' | 'paragraph' | 'description';
}

export interface DogContent {
  id: number;
  name: string;
  title: string;
  image: string;
  gender: 'male' | 'female';
  age?: string;
}

export interface PuppyContent {
  id: number;
  name: string;
  birthDate: string;
  image: string;
  gender: 'male' | 'female';
  price: string;
  available: boolean;
  description: string;
}

export interface SiteContent {
  images: ImageContent[];
  texts: TextContent[];
  dogs: DogContent[];
  puppies: PuppyContent[];
}

const STORAGE_KEY = 'kennel_site_content';

// Получить весь контент
export const getContent = (): SiteContent | null => {
  if (typeof window === 'undefined') return null;
  
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;
  
  try {
    return JSON.parse(stored);
  } catch (error) {
    console.error('Error parsing content:', error);
    return null;
  }
};

// Сохранить весь контент
export const saveContent = (content: SiteContent): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    // Отправляем событие для обновления других компонентов
    window.dispatchEvent(new Event('contentUpdated'));
  } catch (error) {
    console.error('Error saving content:', error);
  }
};

// Получить изображения по секции
export const getImagesBySection = (section: string): ImageContent[] => {
  const content = getContent();
  if (!content) return [];
  
  return content.images.filter(img => img.section === section);
};

// Обновить изображение
export const updateImage = (id: string, updates: Partial<ImageContent>): void => {
  const content = getContent();
  if (!content) return;
  
  const index = content.images.findIndex(img => img.id === id);
  if (index !== -1) {
    content.images[index] = { ...content.images[index], ...updates };
    saveContent(content);
  }
};

// Добавить изображение
export const addImage = (image: ImageContent): void => {
  const content = getContent();
  if (!content) {
    saveContent({
      images: [image],
      texts: [],
      dogs: [],
      puppies: []
    });
    return;
  }
  
  content.images.push(image);
  saveContent(content);
};

// Удалить изображение
export const deleteImage = (id: string): void => {
  const content = getContent();
  if (!content) return;
  
  content.images = content.images.filter(img => img.id !== id);
  saveContent(content);
};

// Получить тексты по секции
export const getTextsBySection = (section: string): TextContent[] => {
  const content = getContent();
  if (!content) return [];
  
  return content.texts.filter(text => text.section === section);
};

// Обновить текст
export const updateText = (id: string, updates: Partial<TextContent>): void => {
  const content = getContent();
  if (!content) return;
  
  const index = content.texts.findIndex(text => text.id === id);
  if (index !== -1) {
    content.texts[index] = { ...content.texts[index], ...updates };
    saveContent(content);
  }
};

// Добавить текст
export const addText = (text: TextContent): void => {
  const content = getContent();
  if (!content) {
    saveContent({
      images: [],
      texts: [text],
      dogs: [],
      puppies: []
    });
    return;
  }
  
  content.texts.push(text);
  saveContent(content);
};

// Получить собак
export const getDogs = (): DogContent[] => {
  const content = getContent();
  return content?.dogs || [];
};

// Обновить собаку
export const updateDog = (id: number, updates: Partial<DogContent>): void => {
  const content = getContent();
  if (!content) return;
  
  const index = content.dogs.findIndex(dog => dog.id === id);
  if (index !== -1) {
    content.dogs[index] = { ...content.dogs[index], ...updates };
    saveContent(content);
  }
};

// Добавить собаку
export const addDog = (dog: DogContent): void => {
  const content = getContent();
  if (!content) {
    saveContent({
      images: [],
      texts: [],
      dogs: [dog],
      puppies: []
    });
    return;
  }
  
  content.dogs.push(dog);
  saveContent(content);
};

// Удалить собаку
export const deleteDog = (id: number): void => {
  const content = getContent();
  if (!content) return;
  
  content.dogs = content.dogs.filter(dog => dog.id !== id);
  saveContent(content);
};

// Получить щенков
export const getPuppies = (): PuppyContent[] => {
  const content = getContent();
  return content?.puppies || [];
};

// Обновить щенка
export const updatePuppy = (id: number, updates: Partial<PuppyContent>): void => {
  const content = getContent();
  if (!content) return;
  
  const index = content.puppies.findIndex(puppy => puppy.id === id);
  if (index !== -1) {
    content.puppies[index] = { ...content.puppies[index], ...updates };
    saveContent(content);
  }
};

// Добавить щенка
export const addPuppy = (puppy: PuppyContent): void => {
  const content = getContent();
  if (!content) {
    saveContent({
      images: [],
      texts: [],
      dogs: [],
      puppies: [puppy]
    });
    return;
  }
  
  content.puppies.push(puppy);
  saveContent(content);
};

// Удалить щенка
export const deletePuppy = (id: number): void => {
  const content = getContent();
  if (!content) return;
  
  content.puppies = content.puppies.filter(puppy => puppy.id !== id);
  saveContent(content);
};

// Инициализация контента по умолчанию
export const initializeDefaultContent = (): void => {
  const content = getContent();
  if (content) return; // Уже инициализирован
  
  const defaultContent: SiteContent = {
    images: [],
    texts: [],
    dogs: [],
    puppies: []
  };
  
  saveContent(defaultContent);
};

// Экспорт всего контента в JSON
export const exportContent = (): string => {
  const content = getContent();
  return JSON.stringify(content, null, 2);
};

// Импорт контента из JSON
export const importContent = (jsonString: string): boolean => {
  try {
    const content = JSON.parse(jsonString);
    saveContent(content);
    return true;
  } catch (error) {
    console.error('Error importing content:', error);
    return false;
  }
};
