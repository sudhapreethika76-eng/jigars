import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate, useInView } from 'framer-motion';
import { ShoppingCart, Sparkles, Droplet, Heart, Star, Zap, Info } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Customizer.css';

function Customizer() {
  const { addToCart } = useCart();
  const previewRef = useRef(null);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const [base, setBase] = useState('classic');
  const [sweetness, setSweetness] = useState(50);
  const [temperature, setTemperature] = useState('cold');
  const [size, setSize] = useState('medium');
  const [addons, setAddons] = useState({
    extraIceCream: false,
    nuts: false,
    cherry: false,
    extraNannari: false,
    badamPisin: false,
    saffron: false,
    jelly: false
  });
  const [showNutrition, setShowNutrition] = useState(false);
  const [hoveredIngredient, setHoveredIngredient] = useState(null);

  const basePrices = {
    classic: 150,
    chocolate: 180,
    rose: 160,
    mango: 170,
    pistachio: 190
  };

  const sizePrices = {
    small: -20,
    medium: 0,
    large: 30
  };

  const addonPrices = {
    extraIceCream: 40,
    nuts: 30,
    cherry: 10,
    extraNannari: 20,
    badamPisin: 25,
    saffron: 50,
    jelly: 15
  };

  const nutritionInfo = {
    classic: { calories: 280, protein: 8, carbs: 45, fat: 6 },
    chocolate: { calories: 320, protein: 9, carbs: 52, fat: 8 },
    rose: { calories: 260, protein: 7, carbs: 42, fat: 5 },
    mango: { calories: 290, protein: 8, carbs: 48, fat: 6 },
    pistachio: { calories: 310, protein: 10, carbs: 44, fat: 9 }
  };

  const calculateTotal = () => {
    let total = basePrices[base];
    total += sizePrices[size];
    if (addons.extraIceCream) total += addonPrices.extraIceCream;
    if (addons.nuts) total += addonPrices.nuts;
    if (addons.cherry) total += addonPrices.cherry;
    if (addons.extraNannari) total += addonPrices.extraNannari;
    if (addons.badamPisin) total += addonPrices.badamPisin;
    if (addons.saffron) total += addonPrices.saffron;
    if (addons.jelly) total += addonPrices.jelly;
    return total;
  };

  const calculateNutrition = () => {
    let base = nutritionInfo[base];
    let total = { ...base };
    
    if (addons.extraIceCream) {
      total.calories += 80;
      total.protein += 2;
      total.carbs += 8;
      total.fat += 4;
    }
    if (addons.nuts) {
      total.calories += 45;
      total.protein += 2;
      total.carbs += 2;
      total.fat += 4;
    }
    if (addons.saffron) {
      total.calories += 5;
      total.protein += 0;
      total.carbs += 1;
      total.fat += 0;
    }
    
    return total;
  };

  const triggerAnimation = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 1000);
  };

  const handleAddonToggle = (addon) => {
    setAddons(prev => ({ ...prev, [addon]: !prev[addon] }));
    triggerAnimation();
  };

  const handleBaseChange = (newBase) => {
    setBase(newBase);
    triggerAnimation();
  };

  const handleSizeChange = (newSize) => {
    setSize(newSize);
    triggerAnimation();
  };

  const handleAddToCart = () => {
    const customProduct = {
      id: `custom-${Date.now()}`,
      name: `Custom ${base.charAt(0).toUpperCase() + base.slice(1)} Jigarthanda`,
      price: calculateTotal(),
      description: `Custom ${size} drink with ${sweetness}% sweetness and ${Object.values(addons).filter(Boolean).length} addons.`,
    };

    const options = {
      base,
      sweetness,
      temperature,
      size,
      addons
    };

    addToCart(customProduct, 1, options);
    triggerAnimation();
  };

  return (
    <div className="customizer-page">
      <div className="container">
        
        <motion.div 
          className="page-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="header-content">
            <div className="header-text">
              <h1>Create Your Perfect <span className="text-gradient">Jigarthanda </span></h1>
              <p className="subtitle">Create the perfect Jigarthanda with our interactive customizer.</p>
            </div>
            <motion.div 
              className="header-badge glass-panel"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
            >
              <Sparkles size={20} className="text-gold" />
              <span>Premium Ingredients</span>
            </motion.div>
          </div>
        </motion.div>

        <div className="customizer-layout">
          {/* Controls Side */}
          <div className="controls-panel glass-panel" data-aos="fade-right">
            
            <div className="control-group">
              <h3><Droplet size={20} className="text-gold" /> Choose Your Base</h3>
              <div className="options-grid base-options">
                {Object.entries({
                  classic: { name: 'Classic Authentic', desc: 'Traditional Madurai recipe', icon: '🥛' },
                  chocolate: { name: 'Belgian Chocolate', desc: 'Rich cocoa goodness', icon: '🍫' },
                  rose: { name: 'Rose Milk', desc: 'Fragrant & refreshing', icon: '🌹' },
                  mango: { name: 'Mango Delight', desc: 'Tropical sweetness', icon: '🥭' },
                  pistachio: { name: 'Pistachio Dream', desc: 'Nutty & creamy', icon: '🌰' }
                }).map(([key, data]) => (
                  <motion.button
                    key={key}
                    className={`option-btn ${base === key ? 'active' : ''}`}
                    onClick={() => handleBaseChange(key)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onHoverStart={() => setHoveredIngredient(key)}
                    onHoverEnd={() => setHoveredIngredient(null)}
                  >
                    <div className="option-icon">{data.icon}</div>
                    <div className="option-content">
                      <span className="option-name">{data.name}</span>
                      <span className="option-desc">{data.desc}</span>
                    </div>
                    <span className="option-price">₹{basePrices[key]}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            
                
                <div className="temp-selector">
                  <label className="control-label">Temperature</label>
                  <div className="temp-options">
                    {['cold', 'chilled', 'frozen'].map((temp) => (
                      <button
                        key={temp}
                        className={`temp-btn ${temperature === temp ? 'active' : ''}`}
                        onClick={() => setTemperature(temp)}
                      >
                        {temp === 'cold' && '❄️ Cold'}
                        {temp === 'chilled' && '🧊 Chilled'}
                        {temp === 'frozen' && '🥶 Frozen'}
                      </button>
                    ))}
                  </div>
                </div>
              
            

            <div className="control-group">
              <h3><Heart size={20} className="text-gold" /> Sweetness Level</h3>
              <div className="slider-container">
                <div className="sweetness-visual">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="sweetness-bubble"
                      initial={{ scale: 0 }}
                      animate={{ 
                        scale: i < (sweetness / 25) ? 1 : 0.3,
                        backgroundColor: i < (sweetness / 25) ? 'var(--color-gold)' : 'rgba(255,255,255,0.2)'
                      }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                    />
                  ))}
                </div>
                <input 
                  type="range" 
                  min="0" max="100" step="25"
                  value={sweetness}
                  onChange={(e) => setSweetness(Number(e.target.value))}
                  className="sweetness-slider"
                />
                <div className="slider-labels">
                  <span>0%</span>
                  <span>25%</span>
                  <span>50%</span>
                  <span>75%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>

            <div className="control-group">
              <h3><Star size={20} className="text-gold" /> Premium Add-ons</h3>
              <div className="options-grid addons">
                {Object.entries({
                  extraIceCream: { name: 'Extra Ice Cream', desc: 'Double the creaminess', icon: '🍦' },
                  nuts: { name: 'Roasted Nuts', desc: 'Crunchy almonds & cashews', icon: '🥜' },
                  cherry: { name: 'Cherry on Top', desc: 'Sweet red cherry', icon: '🍒' },
                  extraNannari: { name: 'Extra Nannari', desc: 'More herbal goodness', icon: '🌿' },
                  badamPisin: { name: 'Badam Pisin', desc: 'Traditional almond gum', icon: '🟤' },
                  saffron: { name: 'Saffron Threads', desc: 'Luxurious golden touch', icon: '💛' },
                  jelly: { name: 'Fruit Jelly', desc: 'Colorful jelly cubes', icon: '🍮' }
                }).map(([key, data]) => (
                  <label 
                    key={key} 
                    className={`addon-checkbox ${addons[key] ? 'active' : ''}`}
                    onMouseEnter={() => setHoveredIngredient(key)}
                    onMouseLeave={() => setHoveredIngredient(null)}
                  >
                    <input 
                      type="checkbox" 
                      checked={addons[key]}
                      onChange={() => handleAddonToggle(key)}
                      hidden
                    />
                    <div className="checkbox-custom">
                      {addons[key] && <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="checkmark"
                      >✓</motion.div>}
                    </div>
                    <div className="addon-content">
                      <span className="addon-icon">{data.icon}</span>
                      <div className="addon-text">
                        <span className="addon-name">{data.name}</span>
                        <span className="addon-desc">{data.desc}</span>
                      </div>
                    </div>
                    <span className="option-price">+₹{addonPrices[key]}</span>
                  </label>
                ))}
              </div>
            </div>

            

          </div>

          {/* Order Summary Side */}
          <div className="preview-panel" data-aos="fade-left">
            <div className="preview-card glass-card">
              <div className="preview-header">
                <h3>Your Order</h3>
              </div>

              <div className="preview-details">
                <div className="summary-section">
                  <h4>Order Summary</h4>
                  <div className="summary-list">
                    <div className="summary-item">
                      <span>{base.charAt(0).toUpperCase() + base.slice(1)} Base ({size})</span>
                      <span>₹{basePrices[base] + sizePrices[size]}</span>
                    </div>
                    <div className="summary-item">
                      <span>Sweetness: {sweetness}%</span>
                      <span>•</span>
                    </div>
                    <div className="summary-item">
                      <span>Temperature: {temperature}</span>
                      <span>•</span>
                    </div>
                    {Object.entries(addons).map(([key, isAdded]) => isAdded && (
                      <motion.div 
                        className="summary-item addon-item" 
                        key={key}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        <span>+ {key.replace(/([A-Z])/g, ' $1').trim()}</span>
                        <span>₹{addonPrices[key]}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                {/* Nutrition Information */}
                <AnimatePresence>
                  {showNutrition && (
                    <motion.div 
                      className="nutrition-section"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <h4>Nutritional Information</h4>
                      <div className="nutrition-grid">
                        {Object.entries(calculateNutrition()).map(([key, value]) => (
                          <div key={key} className="nutrition-item">
                            <span className="nutrition-label">
                              {key === 'calories' && '🔥 Calories'}
                              {key === 'protein' && '💪 Protein'}
                              {key === 'carbs' && '🍞 Carbs'}
                              {key === 'fat' && '🧈 Fat'}
                            </span>
                            <span className="nutrition-value">{value}g</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                <div className="preview-total">
                  <div className="total-label">
                    <span>Total</span>
                    <span className="total-items">{Object.values(addons).filter(Boolean).length + 3} items</span>
                  </div>
                  <motion.span 
                    className="total-amount"
                    key={calculateTotal()}
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring" }}
                  >
                    ₹{calculateTotal()}
                  </motion.span>
                </div>

                <motion.button 
                  className="btn-premium w-100 add-to-cart-btn"
                  onClick={handleAddToCart}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <ShoppingCart size={18} />
                  <span>Add to Cart</span>
                  <motion.div 
                    className="btn-sparkle"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles size={16} />
                  </motion.div>
                </motion.button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Customizer;
