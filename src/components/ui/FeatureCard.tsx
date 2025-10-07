import React from 'react';
import { motion } from 'framer-motion';

type Props = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

const FeatureCard: React.FC<Props> = ({ icon, title, description }) => (
  <motion.div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow" whileHover={{ y: -5 }}>
    <div className="text-4xl text-accent mb-4">{icon}</div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </motion.div>
);

export default FeatureCard;
