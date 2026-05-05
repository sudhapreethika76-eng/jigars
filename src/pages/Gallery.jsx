import React from 'react';
import { motion } from 'framer-motion';
import './Gallery.css';

// Import local assets
import g1Image from '../assets/images/g1.jpg';
import g2Image from '../assets/images/g2.jpg';
import g3Image from '../assets/images/g3.jpg';
import g4Image from '../assets/images/g4.jpg';
import g5Image from '../assets/images/g5.jpg';
import g6Image from '../assets/images/g6.jpg';

const galleryImages = [
  { src: g1Image, title: 'Authentic Preparation', desc: 'Crafted with tradition' },
  { src: g2Image, title: 'Premium Serving', desc: 'A taste of Madurai' },
  { src: g3Image, title: 'Fresh Ingredients', desc: 'Pure Badam Pisin' },
  { src: g4Image, title: 'Summer Refreshment', desc: 'Cooling the heart' },
  { src: g5Image, title: 'Hand-Churned Joy', desc: 'Signature ice cream' },
  { src: g6Image, title: 'Legacy of Taste', desc: 'Since 1995' }
];

function Gallery() {
  return (
    <div className="gallery-page">
      <div className="container">
        
        {/* Page Header */}
        <motion.div 
          className="page-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>Our <span className="text-gradient">Gallery</span></h1>
          <p className="subtitle">Moments of joy, captured in every glass of our traditional Jigarthanda.</p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {galleryImages.map((item, index) => (
            <motion.div
              key={index}
              className="gallery-item glass-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <img src={item.src} alt={item.title} />
              <div className="gallery-overlay">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Gallery;

