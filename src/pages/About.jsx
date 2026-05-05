import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Leaf, Heart, Award, Star } from 'lucide-react';
import './About.css';

// Import local assets
import p2Image from '../assets/images/p2.jpg';
import p5Image from '../assets/images/p5.jpg';
import t1Image from '../assets/images/t1.jpg';
import t2Image from '../assets/images/t2.jpg';
import t3Image from '../assets/images/t3.jpg';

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

function About() {
  return (
    <div className="about-page">
      <div className="container">
        
        {/* Page Header */}
        <motion.div 
          className="page-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>Our <span className="text-gradient">Story</span></h1>
          <p className="subtitle">The heritage of Madurai in every glass, crafted for a modern world.</p>
        </motion.div>

        {/* Story Section */}
        <div className="story-section">
          <motion.div 
            className="story-content"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2>A Legacy of Taste</h2>
            <p>
              Born in the vibrant streets of Madurai, Jigarthanda translates to "Cooling the Heart". Our journey began decades ago with a simple mission: to provide the most authentic, refreshing, and soulful dessert beverage to our community.
            </p>
            <p>
              What makes our Jigarthanda special is the uncompromising dedication to traditional methods. We source pure cow's milk and slowly simmer it for hours until it achieves that perfect caramelized hue and rich flavor.
            </p>
            <p>
              Coupled with natural Badam Pisin (almond gum) known for its cooling properties, aromatic Nannari syrup, and our signature hand-churned ice cream, every sip is a celebration of our culture.
            </p>
          </motion.div>
          <motion.div 
            className="story-image glass-panel"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img src={p5Image} alt="Traditional Preparation" />
          </motion.div>
        </div>

        {/* Values Section */}
        <div className="values-section section-padding">
          <div className="section-header">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Our Core <span className="text-gradient">Values</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              The pillars that stand behind every glass we serve.
            </motion.p>
          </div>

          <div className="values-grid">
            <motion.div 
              className="value-card glass-card"
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="value-icon">
                <Shield size={32} />
              </div>
              <h3>Authenticity</h3>
              <p>We strictly adhere to the original Madurai recipe, ensuring the genuine taste is never compromised.</p>
            </motion.div>

            <motion.div 
              className="value-card glass-card"
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="value-icon">
                <Leaf size={32} />
              </div>
              <h3>Purity</h3>
              <p>100% natural ingredients. No artificial colors, flavors, or preservatives ever enter our kitchen.</p>
            </motion.div>

            <motion.div 
              className="value-card glass-card"
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="value-icon">
                <Heart size={32} />
              </div>
              <h3>Passion</h3>
              <p>Crafted with love and served with a smile. We believe in creating moments of joy for our customers.</p>
            </motion.div>

            <motion.div 
              className="value-card glass-card"
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <div className="value-icon">
                <Award size={32} />
              </div>
              <h3>Quality</h3>
              <p>From sourcing the best farm-fresh milk to premium Nannari roots, we never settle for second best.</p>
            </motion.div>
          </div>
        </div>

        {/* Testimonials Section */}
        <section className="testimonials-section section-padding">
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
        </section>

      </div>
    </div>
  );
}

export default About;

