import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image, { StaticImageData } from 'next/image';
import { FaVenus, FaMars, FaPaw } from 'react-icons/fa';

type Gender = 'male' | 'female';

interface DogCardProps {
  id: number;
  name: string;
  title: string;
  image: StaticImageData | string;
  gender: Gender;
  age: string;
  className?: string;
}

const DogCard: React.FC<DogCardProps> = ({
  id,
  name,
  title,
  image,
  gender,
  age,
  className = '',
}) => {
  const imageSrc = typeof image === 'string' ? image : image.src;
  
  return (
    <div className={`bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow ${className}`}>
      <Link href={`/dogs/${id}`} className="block">
        <motion.div 
          className="relative overflow-hidden h-64"
          whileHover={{ scale: 1.02 }}
        >
          <Image
            src={imageSrc}
            alt={`${name} - ${title}`}
            fill
            className="object-cover transition-transform duration-500 hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            placeholder="blur"
            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
            <div className="text-white">
              <h3 className="text-xl font-bold">{name}</h3>
              <p className="text-sm">{title}</p>
            </div>
          </div>
          
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-md">
            {gender === 'male' ? (
              <FaMars className="text-blue-500 text-lg" />
            ) : (
              <FaVenus className="text-pink-500 text-lg" />
            )}
          </div>
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium flex items-center gap-1">
            <FaPaw className="text-yellow-600" />
            <span>{age}</span>
          </div>
        </motion.div>
        
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
          <p className="text-gray-600 text-sm">{title}</p>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-sm text-gray-500">
              {gender === 'male' ? 'Кобель' : 'Сука'}
            </span>
            <span className="text-sm font-medium text-primary">
              {age}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default DogCard;
