import React from 'react';
import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Heart, Droplets, Shield, Leaf } from 'lucide-react';
import DrinkCard from '../components/DrinkCard';
import './Home.css';

// Import local assets
import p1Image from '../assets/images/p1.jpg';
import p2Image from '../assets/images/p2.jpg';
import p3Image from '../assets/images/p3.jpg';
import p4Image from '../assets/images/p4.jpg';
import p9Image from '../assets/images/p9.jpg';
import p10Image from '../assets/images/p10.jpg';
import p11Image from '../assets/images/p11.jpg';
import t1Image from '../assets/images/t1.jpg';
import t2Image from '../assets/images/t2.jpg';
import t3Image from '../assets/images/t3.jpg';

function AnimatedCounter({ from, to, duration = 2, suffix = '', decimals = 0 }) {
  const ref = React.useRef(null);
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => latest.toFixed(decimals) + suffix);
  const isInView = useInView(ref, { once: true });

  React.useEffect(() => {
    if (isInView) {
      animate(count, to, { duration: duration, ease: "easeOut" });
    }
  }, [count, isInView, to, duration]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

const featuredProducts = [
  {
    id: 'f1',
    name: 'Classic Madurai Special',
    price: 150,
    description: 'The authentic taste of Madurai with rich milk, almond gum, sarsaparilla syrup, and our signature ice cream.',
    image: p1Image,
    isBestSeller: true
  },
  {
    id: 'f2',
    name: 'Royal Chocolate Delight',
    price: 180,
    description: 'A modern twist to the classic, infused with premium Belgian chocolate and topped with chocolate chips.',
    image: p2Image,
    isBestSeller: false
  },
  {
    id: 'f3',
    name: 'Dry Fruit Premium',
    price: 220,
    description: 'Loaded with cashews, almonds, pistachios, and figs for a crunchy, healthy experience.',
    image: p4Image,
    isBestSeller: true
  }
];

const testimonials = [
  {
    id: 't1',
    name: 'Priya Sharma',
    location: 'Chennai',
    rating: 5,
    comment: 'Absolutely authentic! The taste took me back to my childhood days in Madurai. Perfect balance of sweetness and creaminess.',
    image: t1Image
  },
  {
    id: 't2',
    name: 'Rahul Kumar',
    location: 'Bangalore',
    rating: 5,
    comment: 'Best Jigarthanda I\'ve had outside Madurai! The quality is consistent and the service is excellent. Highly recommended!',
    image: t2Image
  },
  {
    id: 't3',
    name: 'Anjali Nair',
    location: 'Coimbatore',
    rating: 5,
    comment: 'The Badam Pisin quality is exceptional! You can taste the authenticity in every sip. Worth every penny!',
    image: t3Image
  }
];

function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg-elements">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
          <div className="blob blob-3"></div>
        </div>

        <div className="container hero-container">
          <div className="hero-content">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="badge-pill glass-panel">
                <Star size={16} fill="var(--color-gold)" className="text-gold" />
                <span>Premium Quality Since 1995</span>
              </div>
              
              <h1 className="hero-title">
                Cool Your Heart,<br />
                Taste The <span className="text-gradient">Tradition</span>.
              </h1>
              
              <p className="hero-subtitle">
                Experience the authentic, creamy, and refreshing Jigarthanda straight from the heart of Madurai. Crafted with heritage, served with love.
              </p>
              
              <div className="hero-actions">
                <Link to="/menu" className="btn-premium">
                  Order Now <ArrowRight size={18} />
                </Link>
                <Link to="/customize" className="btn-outline-premium">
                  Build Your Own
                </Link>
              </div>

              <div className="hero-stats glass-panel">
                <div className="stat-item">
                  <h4><AnimatedCounter from={0} to={50} suffix="k+" /></h4>
                  <p>Customers</p>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                  <h4><AnimatedCounter from={0} to={100} suffix="%" /></h4>
                  <p>Natural</p>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                  <h4><AnimatedCounter from={0} to={4.9} decimals={1} suffix="/5" /></h4>
                  <p>Rating</p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="hero-visual">
            <motion.div 
              className="glass-container"
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, type: "spring", bounce: 0.4 }}
            >
              <div className="hero-image-wrapper">
                <motion.img 
                  src={p9Image} 
                  alt="Signature Jigarthanda" 
                  className="hero-image"
                  animate={{ 
                    y: [0, -10, 0],
                  }}
                  transition={{ 
                    duration: 5, 
                    repeat: Infinity,
                    ease: "easeInOut" 
                  }}
                />
              </div>
              
              </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-section section-padding">
        <div className="container">
          <div className="section-header">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Our Signature <span className="text-gradient">Classics</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Discover the most loved flavors that keep our customers coming back for more.
            </motion.p>
          </div>

          <div className="products-grid">
            {featuredProducts.map((product, index) => (
              <DrinkCard key={product.id} product={product} index={index} />
            ))}
          </div>
          
          <div className="text-center" style={{ marginTop: '4rem' }}>
            <Link to="/menu" className="btn-outline-premium">
              Explore Full Menu
            </Link>
          </div>
        </div>
      </section>
      
      {/* Mini About Section */}
      <section className="about-snippet section-padding">
        <div className="container about-grid">
          <motion.div 
            className="about-visual"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
             <div className="about-image-wrapper glass-panel">
               <img src={p3Image} alt="Our Preparation" />
             </div>
          </motion.div>

          <motion.div 
            className="about-content"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2>The Secret Behind Our <span className="text-gradient">JIGARTHANDA</span></h2>
            <p>
              It's not just a drink; it's an emotion. Our Jigarthanda is made using a generations-old recipe, starting with pure, full-fat milk simmered for hours, blended with natural Badam Pisin and Nannari syrup.
            </p>
            <p>
              Finally, it's topped with a generous scoop of our homemade, slow-churned ice cream that melts in your mouth, creating a symphony of textures.
            </p>
            <ul className="feature-list">
              <li><Shield size={20} className="text-gold" /> Natural Ingredients</li>
              <li><Leaf size={20} className="text-gold" /> Farm-Fresh Dairy</li>
              <li><Star size={20} className="text-gold" /> Hand-Churned Daily</li>
              <li><Heart size={20} className="text-gold" /> Made with Love</li>
            </ul>
            <Link to="/about" className="btn-premium">
              Read Our Story
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section section-padding">
        <div className="container">
          <div className="section-header">
            <h2>What Our <span className="text-gradient">Customers Say</span></h2>
            <p>Real stories from real people who love our Jigarthanda.</p>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={testimonial.id}
                className="testimonial-card glass-panel"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
              >
                <div className="testimonial-header">
                  <div className="customer-avatar">
                    <img src={testimonial.image} alt={testimonial.name} />
                  </div>
                  <div className="customer-info">
                    <h4>{testimonial.name}</h4>
                    <p className="customer-location">{testimonial.location}</p>
                    <div className="rating">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={14} fill="var(--color-gold)" className="text-gold" />
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="testimonial-content">
                  <p>"{testimonial.comment}"</p>
                </div>
                
                <div className="testimonial-footer">
                  <div className="quote-icon">
                    <Star size={24} className="text-gold" style={{ opacity: 0.2 }} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;

