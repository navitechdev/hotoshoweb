import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { FaPaw, FaAward, FaUsers, FaHeart, FaShieldAlt } from 'react-icons/fa';

// Components
import Button from '../components/ui/Button';
import TeamMemberCard from '../components/cards/TeamMemberCard';

// Images - using require for static imports to support blurDataURL
const aboutHero = require('../../public/images/about.jpg');
const team1 = require('../../public/images/team1.jpg');
const team2 = require('../../public/images/team2.jpg');

const About: React.FC = () => {
  const teamMembers = [
    {
      id: 1,
      name: 'Ольга Иванова',
      role: 'Основатель питомника',
      bio: 'Кинолог с 15-летним стажем, эксперт по породе бурят-монгольский волкодав.',
      image: team1,
      social: {
        instagram: '#',
        vk: '#',
        email: 'olga@n-buryatii.ru',
      },
    },
    {
      id: 2,
      name: 'Алексей Петров',
      role: 'Главный ветеринар',
      bio: 'Ветеринарный врач с 10-летним опытом работы с крупными породами собак.',
      image: team2,
      social: {
        instagram: '#',
        vk: '#',
        email: 'alex@n-buryatii.ru',
      },
    },
  ];

  const stats = [
    { id: 1, value: '10+', label: 'Лет опыта', icon: <FaAward /> },
    { id: 2, value: '50+', label: 'Выпущенных щенков', icon: <FaPaw /> },
    { id: 3, value: '100%', label: 'Довольных клиентов', icon: <FaHeart /> },
    { id: 4, value: '15+', label: 'Чемпионов', icon: <FaShieldAlt /> },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gray-900 text-white">
        <div className="absolute inset-0 z-0">
          <Image 
            src={aboutHero} 
            alt="О питомнике" 
            fill
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/80"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">О нашем питомнике</h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8">
              Сохранение и развитие породы бурят-монгольский волкодав с любовью и профессионализмом
            </p>
            <div className="flex flex-wrap justify-center gap-4">
                <Button as={Link} href="/contact" variant="primary" className="mt-8">
                  Связаться с нами
                </Button>
              <Button as={Link} to="/puppies" variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                Наши щенки
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div 
              className="lg:w-1/2"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Наша история</h2>
              <div className="w-20 h-1 bg-accent mb-6"></div>
              <p className="text-gray-600 mb-6">
                Питомник «Наследие Бурятии» был основан в 2010 году с целью сохранения и популяризации 
                аборигенной породы Хотошо/Бурятская собака. Начав с пары собак, сегодня 
                мы гордимся тем, что являемся одним из ведущих питомников по разведению этой удивительной породы.
              </p>
              <p className="text-gray-600 mb-8">
                Наш питомник зарегистрирован в Российской Кинологической Федерации (РКФ) и Международной 
                Кинологической Федерации (FCI). Мы строго следуем стандартам породы и уделяем особое 
                внимание здоровью, психике и рабочим качествам наших собак.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {stats.map((stat) => (
                  <div key={stat.id} className="bg-gray-50 p-4 rounded-lg text-center">
                    <div className="text-3xl font-bold text-accent mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
              <Button as={Link} to="/breed" variant="outline">
                Узнать о породе
              </Button>
            </motion.div>
            
            <motion.div 
              className="lg:w-1/2"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative rounded-xl overflow-hidden shadow-2xl">
                <Image 
                  src={aboutHero} 
                  alt="Наш питомник" 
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
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Наша миссия</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Мы стремимся сохранить и приумножить генофонд Хотошо, 
              поддерживая его уникальные качества и рабочие характеристики.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div 
              className="bg-white p-8 rounded-xl shadow-md text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center text-2xl text-accent mx-auto mb-4">
                <FaPaw />
              </div>
              <h3 className="text-xl font-semibold mb-3">Сохранение породы</h3>
              <p className="text-gray-600">
                Мы работаем над сохранением чистоты породы и её уникальных качеств, 
                строго следуя стандартам и проводя тщательный отбор производителей.
              </p>
            </motion.div>
            
            <motion.div 
              className="bg-white p-8 rounded-xl shadow-md text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center text-2xl text-accent mx-auto mb-4">
                <FaHeart />
              </div>
              <h3 className="text-xl font-semibold mb-3">Здоровье и забота</h3>
              <p className="text-gray-600">
                Мы обеспечиваем нашим собакам отличные условия содержания, 
                сбалансированное питание и регулярный ветеринарный контроль.
              </p>
            </motion.div>
            
            <motion.div 
              className="bg-white p-8 rounded-xl shadow-md text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center text-2xl text-accent mx-auto mb-4">
                <FaUsers />
              </div>
              <h3 className="text-xl font-semibold mb-3">Поддержка владельцев</h3>
              <p className="text-gray-600">
                Мы сопровождаем наших щенков на протяжении всей их жизни, 
                предоставляя консультации и поддержку их новым владельцам.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Наша команда</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Наши специалисты - это команда профессионалов, преданных своему делу и любящих этих удивительных собак.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <TeamMemberCard {...member} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Хотите узнать больше о нас?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Свяжитесь с нами, чтобы задать вопросы или записаться на встречу с нашими собаками
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button as={Link} to="/contact" size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Написать нам
              </Button>
              <Button as="a" href="tel:+71234567890" size="lg" className="bg-white text-primary hover:bg-gray-100">
                Позвонить
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
