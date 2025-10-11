import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight, FaStar } from 'react-icons/fa';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
}

const TestimonialCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Анна Иванова',
      role: 'Владелец хотошо',
      content: 'Приобрели щенка в питомнике «Наследие Бурятии» год назад. За это время  ДРБ Лабримэ вырос в прекрасного, здорового пса с отличным характером.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Дмитрий Петров',
      role: 'Владелец питомника',
      content: 'Сотрудничаем с питомником уже несколько лет. Все собаки обладают отличной психикой и экстерьером.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Елена Сидорова',
      role: 'Кинолог',
      content: 'Как кинолог с 15-летним стажем, могу с уверенностью сказать, что собаки из этого питомника отличаются отменным здоровьем.',
      rating: 5,
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (!isHovered) {
      const timer = setTimeout(nextTestimonial, 5000);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, isHovered]);

  const current = testimonials[currentIndex];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Отзывы наших клиентов</h2>
        
        <div 
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-gray-50 p-8 rounded-xl shadow-lg text-center"
            >
              <FaQuoteLeft className="text-accent text-3xl mx-auto mb-6 opacity-20" />
              <p className="text-lg text-gray-700 mb-6">{current.content}</p>
              
              <div className="flex justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar 
                    key={i} 
                    className={`w-5 h-5 ${i < current.rating ? 'text-yellow-400' : 'text-gray-300'}`} 
                  />
                ))}
              </div>
              
              <h4 className="text-xl font-semibold text-gray-900">{current.name}</h4>
              <p className="text-gray-600">{current.role}</p>
            </motion.div>
          </AnimatePresence>
          
          <button 
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 p-2 rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors"
            aria-label="Previous testimonial"
          >
            <FaChevronLeft className="w-5 h-5 text-gray-700" />
          </button>
          
          <button 
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 p-2 rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors"
            aria-label="Next testimonial"
          >
            <FaChevronRight className="w-5 h-5 text-gray-700" />
          </button>
          
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-accent w-6' : 'bg-gray-300'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;
