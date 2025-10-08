import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaPaw, FaShieldAlt, FaHeart, FaUserFriends, FaHome } from 'react-icons/fa';
import Button from '@/components/ui/Button';

const Breed: React.FC = () => {
  const characteristics = [
    { name: 'Рост', value: '65-75 см (кобели), 60-70 см (суки)' },
    { name: 'Вес', value: '45-70 кг' },
    { name: 'Продолжительность жизни', value: '12-14 лет' },
    { name: 'Темперамент', value: 'Уравновешенный, уверенный, преданный' },
    { name: 'Окрас', value: 'Черный, черно-подпалый, рыжий, зонарный' },
    { name: 'Шерсть', value: 'Двойная, с густым подшерстком' },
  ];

  const careTips = [
    {
      title: 'Питание',
      icon: <FaPaw className="text-accent text-2xl" />,
      description: 'Сбалансированный рацион с высоким содержанием белка. Рекомендуется кормить 2-3 раза в день качественным кормом для крупных пород.',
    },
    {
      title: 'Здоровье',
      icon: <FaHeart className="text-accent text-2xl" />,
      description: 'Регулярные ветеринарные осмотры, вакцинация и обработка от паразитов. Порода отличается крепким здоровьем, но может быть предрасположена к дисплазии тазобедренных суставов.',
    },
    {
      title: 'Уход за шерстью',
      icon: <FaShieldAlt className="text-accent text-2xl" />,
      description: 'Еженедельное вычесывание, в период линьки - ежедневное. Купание по мере необходимости, но не чаще 1 раза в месяц.',
    },
    {
      title: 'Прогулки',
      icon: <FaUserFriends className="text-accent text-2xl" />,
      description: 'Не менее 2 часов активных прогулок в день. Порода нуждается в физических и умственных нагрузках.',
    },
    {
      title: 'Содержание',
      icon: <FaHome className="text-accent text-2xl" />,
      description: 'Лучше всего подходит загородный дом с просторным вольером. Может жить в квартире при условии достаточного выгула.',
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gray-900 text-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Хотошо/Бурятская собака</h1>
            <p className="text-xl md:text-2xl mb-8">
              Древняя аборигенная порода собак, верный друг и надежный защитник
            </p>
            <div className="flex flex-wrap gap-4">
              <Button as={Link} href="/puppies" variant="primary" className="mt-8">
                Смотреть щенков
              </Button>
              <Button as={Link} href="/contact" variant="outline" className="mt-4 md:mt-0 md:ml-4">
                Задать вопрос
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Breed Introduction */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <motion.div
              className="lg:w-1/2"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold mb-6">О породе</h2>
              <div className="w-20 h-1 bg-accent mb-6"></div>
              <div className="space-y-4 text-gray-700">
                <p>
                  Хотошо/Бурятская собака — древняя аборигенная порода собак, традиционно разводимая в Бурятии, Монголии и прилегающих регионах.
                  Эти собаки известны своей преданностью, умом и отличными охранными качествами.
                </p>
                <p>
                  Название "хотошо" переводится с бурятского как "дворовый волк" или "собака, охраняющая подворье".
                  Эти собаки веками использовались кочевыми народами для охраны жилища, выпаса скота и охоты.
                </p>
                <p>
                  Современные хотошо сохранили все лучшие качества своих предков: выносливость, неприхотливость,
                  отличные охранные качества и преданность своей семье.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="lg:w-1/2 rounded-xl overflow-hidden shadow-2xl"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <img
                src="/images/BTbreed.jpg"
                alt="Хотошо/Бурятская собака"
                className="w-full h-auto"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Characteristics */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-4">Характеристики породы</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
          </motion.div>

          <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
              {characteristics.map((char, index) => (
                <motion.div
                  key={index}
                  className="p-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <h3 className="font-semibold text-gray-900">{char.name}</h3>
                  <p className="text-gray-600">{char.value}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Care Tips */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-4">Уход и содержание</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Основные рекомендации по уходу за Хотошо/Бурятской собакой:
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {careTips.map((tip, index) => (
              <motion.div
                key={index}
                className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-shadow"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                  {tip.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{tip.title}</h3>
                <p className="text-gray-600">{tip.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <motion.div
              className="lg:w-1/2 order-2 lg:order-1"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold mb-6">История породы</h2>
              <div className="w-20 h-1 bg-accent mb-6"></div>
              <div className="space-y-4 text-gray-700">
                <p>
                  Хотошо/Бурятская собака — одна из древнейших пород собак, чья история насчитывает несколько тысяч лет.
                  Археологические находки подтверждают, что подобные собаки жили на территории современной Бурятии и Монголии еще в I тысячелетии до нашей эры.
                </p>
                <p>
                  Традиционно хотошо использовались кочевыми народами Центральной Азии для охраны жилищ и скота,
                  а также как охотничьи и ездовые собаки. Их ценили за выносливость, неприхотливость и преданность.
                </p>
                <p>
                  В XX веке порода оказалась на грани исчезновения, но благодаря усилиям энтузиастов в лице Терегуловой М.В. и Батова Н.Н. была восстановлена.
                  В 2000 году порода была официально признана Российской кинологической федерацией (РКФ).
                  </p>
                  <p>
                  Питомник Наследие Бурятии являеться прямым наследником питомника Достояние Республики Бурятии, это фактически продолжение племеной работы и линии Достояние Республики Бурятии.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="lg:w-1/2 order-1 lg:order-2 rounded-xl overflow-hidden shadow-2xl"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <img
                src="/images/1855.jpg"
                alt="История породы Хотошо/Бурятская собака"
                className="w-full h-auto"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Character */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-4">Характер и поведение</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Хотошо — это умная, преданная и уравновешенная собака с ярко выраженными охранными качествами
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <motion.div
              className="bg-gray-50 p-8 rounded-xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-xl font-semibold mb-4 text-center">Достоинства</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Преданный и надежный защитник семьи</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Уравновешенный и спокойный характер</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Отличные сторожевые качества</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Доброжелателен к детям</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Неприхотлив в уходе</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-gray-50 p-8 rounded-xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="text-xl font-semibold mb-4 text-center">Особенности</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-yellow-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>Требует ранней социализации и дрессировки</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-yellow-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>Нуждается в просторном выгуле</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-yellow-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>Может проявлять независимость</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-yellow-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>Склонен к доминированию, если не показать лидерство</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-yellow-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>Может быть агрессивен к другим собакам</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Готовы завести щенка хотошо?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Свяжитесь с нами, чтобы узнать о доступных щенках или задать любые вопросы о породе
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button as={Link} href="/contact" size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Связаться с нами
              </Button>
              <Button as={Link} href="/puppies" size="lg" className="bg-white text-primary hover:bg-gray-100">
                Смотреть щенков
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Breed;
