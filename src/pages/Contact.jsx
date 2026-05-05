import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, MessageCircle } from 'lucide-react';
import './Contact.css';

function Contact() {
  const [formStatus, setFormStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('sending');
    setTimeout(() => {
      setFormStatus('success');
      e.target.reset();
      setTimeout(() => setFormStatus(''), 3000);
    }, 1500);
  };

  return (
    <div className="contact-page">
      <div className="container">
        
        <motion.div 
          className="page-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>Get in <span className="text-gradient">Touch</span></h1>
          <p className="subtitle">We'd love to hear from you. Reach out for orders, feedback, or just to say hi!</p>
        </motion.div>

        <div className="contact-layout">
          {/* Contact Info */}
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="info-card glass-panel">
              <div className="info-icon">
                <MapPin size={24} />
              </div>
              <div>
                <h3>Visit Us</h3>
                <p>12/433, Near Meenakshi Temple, Madurai - 625001</p>
              </div>
            </div>

            <div className="info-card glass-panel">
              <div className="info-icon">
                <Phone size={24} />
              </div>
              <div>
                <h3>Call Us</h3>
                <p>+91 93608 14468</p>
              </div>
            </div>

            <div className="info-card glass-panel">
              <div className="info-icon">
                <Mail size={24} />
              </div>
              <div>
                <h3>Email Us</h3>
                <p>jigarthanda@gmail.com</p>
              </div>
            </div>
            
            <div className="info-card glass-panel" style={{ background: 'var(--color-primary-light)', borderColor: 'var(--color-chocolate)' }}>
              <div className="info-icon" style={{ background: 'var(--color-chocolate)', color: 'white' }}>
                <MessageCircle size={24} />
              </div>
              <div>
                <h3 style={{ color: 'var(--color-chocolate)' }}>Bulk Orders</h3>
                <p>Contact us for events and celebrations!</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            className="contact-form-container glass-panel"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2>Send a Message</h2>
            
            {formStatus === 'success' && (
              <motion.div 
                className="alert success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                ✅ Message sent successfully! We'll get back to you soon.
              </motion.div>
            )}
            
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="Your Name" required />
              </div>
              
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="your@email.com" required />
              </div>
              
              <div className="form-group">
                <label>Subject</label>
                <input type="text" placeholder="What's on your mind?" required />
              </div>
              
              <div className="form-group">
                <label>Message</label>
                <textarea rows="5" placeholder="Tell us more..." required></textarea>
              </div>
              
              <button 
                type="submit" 
                className="btn-premium w-100"
                disabled={formStatus === 'sending'}
              >
                {formStatus === 'sending' ? 'Sending...' : (
                  <>Send Message <Send size={18} /></>
                )}
              </button>
            </form>
          </motion.div>
        </div>
        
        {/* Map */}
        <motion.div 
          className="map-container glass-panel"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125745.89781604928!2d78.04042211993215!3d9.917865239999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c582b1189633%3A0xdc955b7264f63933!2sMadurai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1709664567890!5m2!1sen!2sin" 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Madurai Location"
          ></iframe>
        </motion.div>

      </div>
      
      {/* Floating WhatsApp Button */}
      <motion.div 
        className="floating-wa-wrapper"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
      >
        <motion.div 
          className="wa-tooltip"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2 }}
        >
          Need help? <span>Chat with us</span>
        </motion.div>
        
        <a 
          href="https://wa.me/919360814468" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="floating-wa"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
          </motion.div>
          <span className="wa-pulse"></span>
        </a>
      </motion.div>
    </div>
  );
}

export default Contact;
