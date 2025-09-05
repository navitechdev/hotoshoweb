import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaPaperPlane } from 'react-icons/fa';
import { FaVk, FaInstagram, FaYoutube, FaTelegram } from 'react-icons/fa';

// Components
import Button from '../components/ui/Button';
import { contactInfo, socialLinks } from '../config';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{success: boolean; message: string} | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      
      if (data.success) {
        setSubmitStatus({
          success: true,
          message: data.message || 'Ваше сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время.'
        });
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
        });
      } else {
        throw new Error(data.message || 'Произошла ошибка при отправке сообщения');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus({
        success: false,
        message: error instanceof Error ? error.message : 'Произошла ошибка при отправке сообщения. Пожалуйста, попробуйте еще раз.'
      });
    } finally {
      setIsSubmitting(false);
      
      // Clear status message after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    }
  };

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
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Свяжитесь с нами</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              У вас есть вопросы о наших собаках или хотите узнать больше о породе? Мы будем рады помочь!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Contact Form */}
            <motion.div 
              className="lg:w-1/2"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold mb-6">Напишите нам</h2>
                
                {submitStatus && (
                  <div className={`p-4 mb-6 rounded-lg ${
                    submitStatus.success ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {submitStatus.message}
                  </div>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                        Ваше имя <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent"
                        placeholder="Иван Иванов"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent"
                        placeholder="example@mail.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Телефон
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent"
                      placeholder="+7 (___) ___-____"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                      Тема <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent bg-white"
                    >
                      <option value="">Выберите тему</option>
                      <option value="puppy">Информация о щенках</option>
                      <option value="breeding">Вопросы по разведению</option>
                      <option value="general">Общие вопросы</option>
                      <option value="other">Другое</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                      Сообщение <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent"
                      placeholder="Ваше сообщение..."
                    ></textarea>
                  </div>
                  
                  <div className="pt-2">
                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full flex items-center justify-center"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        'Отправка...'
                      ) : (
                        <>
                          <FaPaperPlane className="mr-2" />
                          Отправить сообщение
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </div>
            </motion.div>
            
            {/* Contact Info */}
            <motion.div 
              className="lg:w-1/2"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="space-y-8">
                <div className="bg-gray-50 p-8 rounded-xl">
                  <h2 className="text-2xl font-bold mb-6">Контактная информация</h2>
                  <p className="text-gray-600 mb-6">
                    Мы всегда рады общению с любителями породы бурят-монгольский волкодав. 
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
                    {/* Replace with actual map embed */}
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
                    <Button as={Link} to="/faq" variant="outline" className="border-white text-white hover:bg-white/10">
                      Смотреть все вопросы
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Заинтересованы в нашем питомнике?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Приезжайте к нам в гости и познакомьтесь с нашими собаками лично!
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button as="a" href="tel:+71234567890" size="lg" className="bg-accent hover:bg-accent-dark">
                Позвонить нам
              </Button>
              <Button as={Link} to="/about" variant="outline" size="lg">
                О питомнике
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
