import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';
import { FaVk, FaInstagram, FaYoutube, FaTelegram } from 'react-icons/fa';
import Link from 'next/link';
import Button from '../ui/Button';
import { contactInfo, socialLinks } from '../../config';

interface ContactInfoProps {
  className?: string;
}

const ContactInfo: React.FC<ContactInfoProps> = ({ className = '' }) => {
  const contactInfoList = [
    {
      icon: <FaMapMarkerAlt className="text-2xl text-accent" />,
      title: 'Адрес',
      content: contactInfo.address,
    },
    {
      icon: <FaPhone className="text-2xl text-accent" />,
      title: 'Телефон',
      content: contactInfo.phone,
      href: `tel:${contactInfo.phone.replace(/[^0-9+]/g, '')}`,
    },
    {
      icon: <FaEnvelope className="text-2xl text-accent" />,
      title: 'Email',
      content: contactInfo.email,
      href: `mailto:${contactInfo.email}`,
    },
    {
      icon: <FaClock className="text-2xl text-accent" />,
      title: 'Часы работы',
      content: contactInfo.workingHours,
    },
  ];

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className="space-y-8">
        <div className="bg-gray-50 p-8 rounded-xl">
          <h2 className="text-2xl font-bold mb-6">Контактная информация</h2>
          <p className="text-gray-600 mb-6">
            Мы всегда рады общению с любителями породы Хотошо/Бурятская собака.
            Свяжитесь с нами удобным для вас способом, и мы ответим в ближайшее время.
          </p>

          <div className="space-y-6">
            {contactInfoList.map((item, index) => (
              <div key={index} className="flex">
                <div className="flex-shrink-0 mr-4">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">{item.title}</h3>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-gray-600 hover:text-accent transition-colors"
                    >
                      {item.content}
                    </a>
                  ) : (
                    <p className="text-gray-600">{item.content}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <h3 className="font-medium text-gray-900 mb-3">Мы в соцсетях</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 flex items-center justify-center rounded-full text-white ${social.color} transition-colors`}
                  whileHover={{ y: -3 }}
                  aria-label={social.name}
                >
                  {social.icon === 'vk' && <FaVk />}
                  {social.icon === 'instagram' && <FaInstagram />}
                  {social.icon === 'youtube' && <FaYoutube />}
                  {social.icon === 'telegram' && <FaTelegram />}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gray-50 p-8 rounded-xl">
          <h2 className="text-2xl font-bold mb-6">Как добраться</h2>
          <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden bg-gray-200">
            <div className="w-full h-64 flex items-center justify-center text-gray-400">
              [Карта будет отображаться здесь]
            </div>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            Питомник находится в экологически чистом районе с просторными вольерами для собак.
            Посещение возможно по предварительной записи.
          </p>
        </div>

        <div className="bg-primary text-white p-8 rounded-xl">
          <h2 className="text-2xl font-bold mb-4">Частые вопросы</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-medium">Как выбрать щенка?</h3>
              <p className="text-primary-100 text-sm mt-1">
                Мы поможем вам подобрать щенка в зависимости от ваших предпочтений и целей.
              </p>
            </div>
            <div>
              <h3 className="font-medium">Есть ли доставка в другие города?</h3>
              <p className="text-primary-100 text-sm mt-1">
                Да, мы организуем доставку щенков в любой регион России и за рубеж.
              </p>
            </div>
            <div>
              <h3 className="font-medium">Какие документы выдаются с щенком?</h3>
              <p className="text-primary-100 text-sm mt-1">
                Все наши щенки имеют документы РКФ, ветеринарный паспорт и родословную.
              </p>
            </div>
          </div>
          <div className="mt-6">
            <Button as={Link} href="/faq" variant="outline" className="border-white text-white hover:bg-white/10">
              Смотреть все вопросы
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ContactInfo;