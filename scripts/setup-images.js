import { createWriteStream, existsSync, mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import https from 'https';
import { pipeline } from 'stream/promises';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Create images directory if it doesn't exist
const imagesDir = join(__dirname, '..', 'public', 'images');
if (!existsSync(imagesDir)) {
  mkdirSync(imagesDir, { recursive: true });
}

// Sample images from Unsplash (free to use)
const sampleImages = [
  {
    url: 'https://images.unsplash.com/photo-1583511655826-057004d788e1?w=800&q=80',
    filename: 'hero.jpg'
  },
  {
    url: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=800&q=80',
    filename: 'about-hero.jpg'
  },
  {
    url: 'https://images.unsplash.com/photo-1518020382112-a48118f8b1a3?w=800&q=80',
    filename: 'labrima.jpg'
  },
  {
    url: 'https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=800&q=80',
    filename: 'gohon.jpg'
  },
  {
    url: 'https://images.unsplash.com/photo-1544568100-847a948585b9?w=800&q=80',
    filename: 'darja.jpg'
  },
  {
    url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80',
    filename: 'marat.jpg'
  },
  {
    url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    filename: 'team2.jpg'
  },
  {
    url: 'https://images.unsplash.com/photo-1583337130417-3346c54c0734?w=800&q=80',
    filename: 'breed-main.jpg'
  },
  {
    url: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800&q=80',
    filename: 'breed-history.jpg'
  },
  {
    url: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80',
    filename: 'puppy1.jpg'
  },
  {
    url: 'https://images.unsplash.com/photo-1594149929911-78975a43d4f5?w=800&q=80',
    filename: 'puppy2.jpg'
  },
  {
    url: 'https://images.unsplash.com/photo-1587302240273-35f6580a4603?w=800&q=80',
    filename: 'puppy3.jpg'
  }
];

async function downloadImage(url, filepath) {
  console.log(`Downloading ${url} to ${filepath}`);
  const response = await new Promise((resolve, reject) => {
    https.get(url, resolve).on('error', reject);
  });
  
  if (response.statusCode !== 200) {
    throw new Error(`Failed to download image: ${response.statusCode}`);
  }
  
  await pipeline(
    response,
    createWriteStream(filepath)
  );
  
  console.log(`Downloaded ${filepath}`);
}

async function main() {
  console.log('Starting image download...');
  
  for (const image of sampleImages) {
    const filepath = join(imagesDir, image.filename);
    
    // Skip if file already exists
    if (existsSync(filepath)) {
      console.log(`Skipping ${image.filename} - already exists`);
      continue;
    }
    
    try {
      await downloadImage(image.url, filepath);
    } catch (error) {
      console.error(`Error downloading ${image.url}:`, error.message);
    }
  }
  
  console.log('Image download complete!');
}

main().catch(console.error);
