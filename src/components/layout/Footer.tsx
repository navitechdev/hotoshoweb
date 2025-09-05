import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaFacebook, FaInstagram, FaVk, FaYoutube, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  interface NavLink {
    name: string;
    path: string;
    href?: never;
    icon?: never;
  }

  interface ContactLink {
    name: string;
    href: string;
    icon: React.ReactNode;
    path?: never;
  }

  type FooterLink = NavLink | ContactLink;

  const footerLinks: Array<{
    title: string;
    links: FooterLink[];
  }> = [
    {
      title: 'Навигация',
      links: [
        { name: 'Главная', path: '/' },
        { name: 'О питомнике', path: '/about' },
        { name: 'Наши собаки', path: '/dogs' },
        { name: 'Щенки', path: '/puppies' },
        { name: 'О породе', path: '/breed' },
        { name: 'Контакты', path: '/contact' },
      ],
    },
    {
      title: 'Контакты',
      links: [
        { name: '+7 (123) 456-78-90', href: 'tel:+71234567890', icon: <FaPhone className="mr-2" /> },
        { name: 'info@n-buryatii.ru', href: 'mailto:info@n-buryatii.ru', icon: <FaEnvelope className="mr-2" /> },
        { name: 'Республика Бурятия, г. Улан-Удэ', href: '#', icon: <FaMapMarkerAlt className="mr-2" /> },
      ],
    },
  ];

  const socialLinks = [
    { name: 'ВКонтакте', icon: <FaVk />, href: 'https://vk.com' },
    { name: 'Instagram', icon: <FaInstagram />, href: 'https://instagram.com' },
    { name: 'Facebook', icon: <FaFacebook />, href: 'https://facebook.com' },
    { name: 'YouTube', icon: <FaYoutube />, href: 'https://youtube.com' },
  ];

  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-1"
          >
            <h3 className="text-xl font-bold mb-4">Наследие Бурятии</h3>
            <p className="text-gray-300 mb-4">
              Профессиональный питомник бурят-монгольских волкодавов (хотошо). Занимаемся разведением и сохранением этой замечательной породы.
            </p>
            <div className="flex space-x-4 mt-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-accent text-xl transition-colors"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Navigation and Contact */}
          {footerLinks.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
              className="lg:col-span-1"
            >
              <h4 className="text-lg font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    {link.path !== undefined ? (
                      <Link
                        href={link.path}
                        className="text-gray-400 hover:text-white transition-colors"
                      >
                        {link.name}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="text-gray-300 hover:text-accent transition-colars flex items-center"
                      >
                        {link.icon}
                        <span>{link.name}</span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-1"
          >
            <h4 className="text-lg font-semibold mb-4">Подписаться на новости</h4>
            <p className="text-gray-300 mb-4">Будьте в курсе последних новостей и появления щенков.</p>
            <form className="space-y-3">
              <div>
                <input
                  type="email"
                  placeholder="Ваш email"
                  className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-accent hover:bg-accent-dark text-white font-medium py-2 px-4 rounded-lg transition-colors"
              >
                Подписаться
              </button>
            </form>
          </motion.div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              &copy; {currentYear} Наследие Бурятии. Все права защищены.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">
                Политика конфиденциальности
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">
                Условия использования
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
