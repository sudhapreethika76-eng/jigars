import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import DrinkCard from '../components/DrinkCard';
import './Menu.css';

// Import images
import p1Image from '../assets/images/p1.jpg';
import p2Image from '../assets/images/p2.jpg';
import p3Image from '../assets/images/p3.jpg';
import p4Image from '../assets/images/p4.jpg';
import p5Image from '../assets/images/p5.jpg';
import p6Image from '../assets/images/p6.jpg';
import p7Image from '../assets/images/p7.jpg';
import p8Image from '../assets/images/p8.jpg';
import p9Image from '../assets/images/p9.jpg';
import p10Image from '../assets/images/p10.jpg';
import p11Image from '../assets/images/p11.jpg';

const allProducts = [
  {
    id: 'p1',
    name: 'Classic Madurai Special',
    price: 150,
    category: 'classic',
    description: 'The authentic taste of Madurai with rich milk, almond gum, and ice cream.',
    image: p1Image,
    isBestSeller: true
  },
  {
    id: 'p2',
    name: 'Royal Chocolate Delight',
    price: 180,
    category: 'flavored',
    description: 'A modern twist to the classic, infused with premium Belgian chocolate.',
    image: p2Image,
    isBestSeller: false
  },
  {
    id: 'p3',
    name: 'Rose Milk Magic',
    price: 160,
    category: 'flavored',
    description: 'Fragrant rose syrup blended with rich creamy milk.',
    image: p3Image,
    isBestSeller: false
  },
  {
    id: 'p4',
    name: 'Dry Fruit Premium',
    price: 220,
    category: 'premium',
    description: 'Loaded with cashews, almonds, pistachios, and figs for a crunchy experience.',
    image: p4Image,
    isBestSeller: true
  },
  {
    id: 'p5',
    name: 'Filter Coffee Fusion',
    price: 170,
    category: 'specials',
    description: 'South Indian filter coffee meets traditional Jigarthanda.',
    image: p5Image,
    isBestSeller: false
  },
  {
    id: 'p6',
    name: 'Basundi Jigarthanda',
    price: 200,
    category: 'premium',
    description: 'Extra thick and rich milk simmered to basundi consistency.',
    image: p6Image,
    isBestSeller: false
  },
  {
    id: 'p7',
    name: 'Mango Mania',
    price: 190,
    category: 'flavored',
    description: 'A summer special with fresh mango pulp and classic jigarthanda base.',
    image: p7Image,
    isBestSeller: true
  },
  {
    id: 'p8',
    name: 'Kesar Pista Royality',
    price: 230,
    category: 'premium',
    description: 'Rich saffron strands and crushed pistachios make this a royal treat.',
    image: p8Image,
    isBestSeller: false
  },
  {
    id: 'p9',
    name: 'Classic Signature',
    price: 160,
    category: 'classic',
    description: 'Our signature preparation with an extra scoop of handmade ice cream.',
    image: p9Image,
    isBestSeller: false
  },
  {
    id: 'p10',
    name: 'Chocolate Overload',
    price: 210,
    category: 'flavored',
    description: 'Chocolate ice cream, choco chips, and chocolate syrup in our classic base.',
    image: p10Image,
    isBestSeller: false
  },
  {
    id: 'p11',
    name: 'Nannari Cooler',
    price: 140,
    category: 'specials',
    description: 'Extra nannari syrup for the ultimate summer cooling experience.',
    image: p11Image,
    isBestSeller: true
  }
];

const categories = [
  { id: 'all', label: 'All Delights' },
  { id: 'classic', label: 'Classic' },
  { id: 'flavored', label: 'Flavored' },
  { id: 'premium', label: 'Premium' },
  { id: 'specials', label: 'Specials' }
];

function Menu() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState(allProducts);

  useEffect(() => {
    let result = allProducts;
    
    if (activeCategory !== 'all') {
      result = result.filter(product => product.category === activeCategory);
    }
    
    if (searchQuery) {
      result = result.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    setFilteredProducts(result);
  }, [activeCategory, searchQuery]);

  return (
    <div className="menu-page">
      <div className="container">
        
        <motion.div 
          className="page-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Explore Our<span className="text-gradient">Menu</span>
          </motion.h1>
          <motion.p 
            className="subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Discover our curated range of authentic Madurai Jigarthanda, crafted with love and tradition.
          </motion.p>
        </motion.div>

        <motion.div 
          className="menu-controls"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <div className="categories">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="search-bar">
            <span className="search-icon">
              <Search size={20} />
            </span>
            <input 
              type="text" 
              placeholder="Search your favorite..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </motion.div>

        <motion.div 
          className="products-grid"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product, index) => (
                <DrinkCard key={product.id} product={product} index={index} />
              ))
            ) : (
              <motion.div 
                className="no-results"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key="no-results"
              >
                <div className="no-results-icon">🍦</div>
                <h3>No delights found</h3>
                <p>Try adjusting your search or category filter.</p>
                <button 
                  className="btn-premium"
                  onClick={() => {
                    setActiveCategory('all');
                    setSearchQuery('');
                  }}
                >
                  Clear All Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

      </div>
    </div>
  );
}

export default Menu;

