import React from 'react';
import Button from '../ui/Button';

const CTASection: React.FC<{ title?: string; subtitle?: string }> = ({ title, subtitle }) => (
  <section className="py-20 bg-primary text-white">
    <div className="container mx-auto px-4 text-center">
      <div className="">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">{title || 'Хотите завести щенка?'}</h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto">{subtitle || 'Свяжитесь с нами, чтобы узнать о доступных щенках или задать любые вопросы'}</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button href="/contact" size="lg" variant="outline" className="border-white text-white hover:bg-white/10">Связаться с нами</Button>
          <Button href="/available-puppies" size="lg" className="bg-white text-primary hover:bg-gray-100">Доступные щенки</Button>
        </div>
      </div>
    </div>
  </section>
);

export default CTASection;
