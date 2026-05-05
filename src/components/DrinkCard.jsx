import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './DrinkCard.css';

function DrinkCard({ product, index }) {
  const { addToCart } = useCart();

  return (
    <motion.div 
      className="drink-card glass-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -10 }}
    >
      {product.isBestSeller && (
        <div className="badge-bestseller">Best Seller</div>
      )}
      
      <div className="card-image-container">
        <motion.img 
          src={product.image} 
          alt={product.name}
          whileHover={{ scale: 1.1, rotate: 2 }}
          transition={{ type: "spring", stiffness: 300 }}
        />
        <div className="card-overlay"></div>
      </div>
      
      <div className="card-content">
        <div className="card-header">
          <h3>{product.name}</h3>
          <span className="price">₹{product.price}</span>
        </div>
        <p className="description">{product.description}</p>
        
        <button 
          className="btn-premium w-100" 
          onClick={() => addToCart(product)}
        >
          <ShoppingCart size={18} />
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
}

export default DrinkCard;
