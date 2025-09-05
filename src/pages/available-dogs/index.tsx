import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaPaw } from 'react-icons/fa';
import Dogs from '../dogs';

const AvailableDogsPage = () => {
  return (
    <div className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Наши собаки</h1>
          <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Наши чемпионы и производители породы Хотошо
          </p>
        </motion.div>
        
        <Dogs />
      </div>
    </div>
  );
};

export default AvailableDogsPage;
