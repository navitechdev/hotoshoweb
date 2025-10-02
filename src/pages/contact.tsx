import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

// Components
import Button from '../components/ui/Button';
import ContactForm from '../components/sections/ContactForm';
import ContactInfo from '../components/sections/ContactInfo';

const Contact: React.FC = () => {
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
            <ContactForm className="lg:w-1/2" />
            <ContactInfo className="lg:w-1/2" />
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
              <Button as={Link} href="/about" variant="outline" size="lg">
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
