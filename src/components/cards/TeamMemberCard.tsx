import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaVk, FaEnvelope } from 'react-icons/fa';
import { StaticImageData } from 'next/image';

interface SocialLinks {
  instagram?: string;
  vk?: string;
  email?: string;
  [key: string]: string | undefined;
}

interface TeamMemberCardProps {
  id: number;
  name: string;
  role: string;
  bio: string;
  image: string | StaticImageData;
  social: SocialLinks;
}

const TeamMemberCard: React.FC<TeamMemberCardProps> = ({
  name,
  role,
  bio,
  image,
  social,
}) => {
  const socialIcons: Record<string, React.ReactNode> = {
    instagram: <FaInstagram className="w-5 h-5" />,
    vk: <FaVk className="w-5 h-5" />,
    email: <FaEnvelope className="w-5 h-5" />,
  };

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
      <div className="relative h-64 overflow-hidden">
        <motion.div 
          className="w-full h-full relative overflow-hidden"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <img
            src={typeof image === 'string' ? image : image.src}
            alt={name}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
      
      <div className="p-6">
        <div className="mb-2">
          <h3 className="text-xl font-bold text-gray-900">{name}</h3>
          <p className="text-accent font-medium">{role}</p>
        </div>
        
        <p className="text-gray-600 mb-4">{bio}</p>
        
        <div className="flex space-x-3 pt-4 border-t border-gray-100">
          {Object.entries(social).map(([platform, url]) => {
            if (!url || platform === 'email') return null;
            
            return (
              <motion.a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-accent transition-colors"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.9 }}
                aria-label={`${name}'s ${platform}`}
              >
                {socialIcons[platform]}
              </motion.a>
            );
          })}
          
          {social.email && (
            <motion.a
              href={`mailto:${social.email}`}
              className="text-gray-400 hover:text-accent transition-colors"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.9 }}
              aria-label={`Email ${name}`}
            >
              <FaEnvelope className="w-5 h-5" />
            </motion.a>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeamMemberCard;
