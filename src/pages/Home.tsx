import React from 'react';
import { motion } from 'framer-motion';
import { FaPaw, FaHeart, FaShieldAlt } from 'react-icons/fa';
import Button from '../components/ui/Button';
import TestimonialCarousel from '../components/sections/TestimonialCarousel';
import DogCard from '../components/cards/DogCard';
import FeatureCard from '../components/ui/FeatureCard';
import CTASection from '../components/sections/CTASection';
import type { StaticImageData } from 'next/image';

// Images
import Image from 'next/image';
import heroImage from '../../public/images/hero-bg.jpg';
import dog1 from '../../public/images/labrima.jpg';
import dog2 from '../../public/images/gohon.jpg';
import dog3 from '../../public/images/darja.jpg';
import puppy2 from '../../public/images/puppy2.jpg';

type Gender = 'male' | 'female';

interface DogCardProps {
  id: number;
  name: string;
  title: string;
  image: StaticImageData;
  gender: Gender;
  age: string;
}

// FeatureCard component moved to src/components/ui/FeatureCard.tsx

const Home: React.FC = () => {
  const dogs: Array<{
    id: number;
    name: string;
    title: string;
    image: StaticImageData;
    gender: 'male' | 'female';
    age: string;
  }> = [
    {
      id: 1,
      name: 'ДРБ Лабримэ',
      title: 'Чемпион России , Чемпион Евразии, Победитель выставки Россия, Чемпион РКФ, Чемпион НКП',
      image: dog1,
      gender: 'female',
      age: '10 лет'
    },
    {
      id: 2,
      name: 'ДРБ Гохон-Сэнхэ',
      title: 'Чемпионка мира 2016 года',
      image: dog2,
      gender: 'female',
      age: '10 лет'
    },
    {
      id: 3,
      name: 'ДРБ Даржа',
      title: 'Чемпион России, Чемпион РКФ',
      image: dog3,
      gender: 'male',
      age: '2 года'
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center text-white bg-gray-900">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImage}
            alt="{Хотошо/Бурятская собака}"
            fill
            className="object-cover opacity-70"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent" />
        </div>

        <motion.div
          className="container mx-auto px-4 z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Хотошо - гордость Бурятии
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Сохранение и развитие аборигенной породы с любовью и заботой
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button
              href="/available-dogs"
              size="lg"
            >
              Наши собаки
            </Button>
            <Button
              href="/about"
              variant="outline"
              size="lg"
            >
              О нас
            </Button>
          </div>
        </motion.div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <FaPaw className="text-2xl text-white" />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Почему выбирают нас</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Наш питомник предлагает здоровых, воспитанных щенков с отличной родословной и полным пакетом документов.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard icon={<FaPaw />} title="Чистокровные щенки" description="Все наши собаки имеют документы РКФ и происходят от титулованных производителей." />
            <FeatureCard icon={<FaHeart />} title="Забота о здоровье" description="Все щенки проходят ветеринарный контроль, вакцинацию и дегельминтизацию." />
            <FeatureCard icon={<FaShieldAlt />} title="Пожизненная поддержка" description="Мы всегда на связи с нашими покупателями и готовы помочь советом в любое время." />
          </div>
        </div>
      </section>

      {/* Featured Dogs */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Наши чемпионы</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Познакомьтесь с нашими звездами - гордостью питомника «Наследие Бурятии»
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {dogs.map((dog, index) => (
              <motion.div
                key={dog.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <DogCard
                  name={dog.name}
                  title={dog.title}
                  image={dog.image}
                  gender={dog.gender}
                  age={dog.age}
                />
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button href="/dogs" size="lg">
              Смотреть всех собак
            </Button>
          </motion.div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div
              className="lg:w-1/2"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative rounded-xl overflow-hidden shadow-2xl">
                <Image
                  src={puppy2}
                  alt="О питомнике"
                  className="w-full h-auto"
                  width={600}
                  height={400}
                />
                <div className="absolute -bottom-6 -right-6 bg-accent text-white p-6 rounded-lg shadow-lg">
                  <span className="block text-3xl font-bold">10+</span>
                  <span className="text-sm">Лет опыта</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="lg:w-1/2"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">О нашем питомнике</h2>
              <div className="w-20 h-1 bg-accent mb-6"></div>
              <p className="text-gray-600 mb-6">
                Питомник «Наследие Бурятии» занимается разведением и сохранением Хотошо/Бурятская собака с 2010 года.
                Питомник «Наследие Бурятии» являеться прямым наследником питомника Достояние Республики Бурятии, это фактически продолжение племеной работы и линии Достояние Республики Бурятии.
                Наша миссия — сохранить и приумножить генофонд этой удивительной аборигенной породы.
              </p>
              <p className="text-gray-600 mb-8">
                Все наши собаки проходят тщательный отбор, имеют отличную родословную и участвуют в выставках.
                Мы гордимся тем, что наши выпускники становятся не только домашними любимцами, но и чемпионами выставок.
              </p>
              <Button href="/about" variant="outline">
                Узнать больше
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      <TestimonialCarousel />
      <CTASection />
    </div>
  );
};

export default Home;
