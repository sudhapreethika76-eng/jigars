import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

function Footer() {
  return (
    <footer style={{ 
      background: 'linear-gradient(135deg, #2A1D18 0%, #1A1210 100%)', 
      borderRadius: '24px 24px 0 0', 
      marginTop: '4rem', 
      padding: '4rem 2rem 2rem',
      borderBottom: 'none', 
      borderLeft: 'none', 
      borderRight: 'none',
      borderTop: '3px solid var(--color-gold)'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem' }}>
        
        <div>
          <h2 style={{ fontFamily: 'Playfair Display', fontSize: '2rem', marginBottom: '1rem', color: 'var(--color-milk)' }}>
            Jigar<span className="text-gradient">Thanda</span>
          </h2>
          <p style={{ color: 'rgba(253, 251, 247, 0.8)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
            Authentic Madurai Jigarthanda, crafted with love and tradition. Cool your heart and taste the heritage in every sip.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="#" style={{ 
              width: '40px', 
              height: '40px', 
              padding: 0, 
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid var(--color-gold)',
              color: 'var(--color-gold)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'var(--color-gold)';
              e.target.style.color = '#1A1210';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.color = 'var(--color-gold)';
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="#" style={{ 
              width: '40px', 
              height: '40px', 
              padding: 0, 
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid var(--color-gold)',
              color: 'var(--color-gold)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'var(--color-gold)';
              e.target.style.color = '#1A1210';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.color = 'var(--color-gold)';
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#" style={{ 
              width: '40px', 
              height: '40px', 
              padding: 0, 
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid var(--color-gold)',
              color: 'var(--color-gold)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'var(--color-gold)';
              e.target.style.color = '#1A1210';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.color = 'var(--color-gold)';
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-twitter"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
          </div>
        </div>

        <div>
          <h4 style={{ marginBottom: '1.5rem', fontSize: '1.2rem', color: 'var(--color-milk)' }}>Quick Links</h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <li><Link to="/about" style={{ color: 'rgba(253, 251, 247, 0.8)', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'var(--color-gold)'} onMouseLeave={(e) => e.target.style.color = 'rgba(253, 251, 247, 0.8)'}>Our Story</Link></li>
            <li><Link to="/menu" style={{ color: 'rgba(253, 251, 247, 0.8)', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'var(--color-gold)'} onMouseLeave={(e) => e.target.style.color = 'rgba(253, 251, 247, 0.8)'}>Explore Menu</Link></li>
            <li><Link to="/customize" style={{ color: 'rgba(253, 251, 247, 0.8)', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'var(--color-gold)'} onMouseLeave={(e) => e.target.style.color = 'rgba(253, 251, 247, 0.8)'}>Build Your Drink</Link></li>
            <li><Link to="/gallery" style={{ color: 'rgba(253, 251, 247, 0.8)', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'var(--color-gold)'} onMouseLeave={(e) => e.target.style.color = 'rgba(253, 251, 247, 0.8)'}>Gallery</Link></li>
            <li><Link to="/contact" style={{ color: 'rgba(253, 251, 247, 0.8)', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'var(--color-gold)'} onMouseLeave={(e) => e.target.style.color = 'rgba(253, 251, 247, 0.8)'}>Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 style={{ marginBottom: '1.5rem', fontSize: '1.2rem', color: 'var(--color-milk)' }}>Contact Info</h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li style={{ display: 'flex', gap: '1rem', color: 'rgba(253, 251, 247, 0.8)' }}>
              <MapPin size={20} style={{ color: 'var(--color-chocolate)', flexShrink: 0 }} />
              <span>12/433, Near Meenakshi Temple, Madurai - 625001</span>
            </li>
            <li style={{ display: 'flex', gap: '1rem', color: 'rgba(253, 251, 247, 0.8)' }}>
              <Phone size={20} style={{ color: 'var(--color-chocolate)', flexShrink: 0 }} />
              <span>+91 93608 14468</span>
            </li>
            <li style={{ display: 'flex', gap: '1rem', color: 'rgba(253, 251, 247, 0.8)' }}>
              <Mail size={20} style={{ color: 'var(--color-chocolate)', flexShrink: 0 }} />
              <span>jigarthanda@gmail.com</span>
            </li>
            
          </ul>
        </div>
      </div>
      
      <div style={{ maxWidth: '1200px', margin: '3rem auto 0', paddingTop: '1.5rem', borderTop: '1px solid rgba(212, 175, 55, 0.3)', textAlign: 'center', color: 'rgba(253, 251, 247, 0.6)', fontSize: '0.9rem' }}>
        <p>&copy; {new Date().getFullYear()} JigarThanda. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
