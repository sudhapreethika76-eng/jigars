import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { ArrowLeft, ShoppingBag, User, MapPin, Phone, CreditCard, Truck, Shield } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import './Checkout.css';

function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    pincode: '',
    paymentMethod: 'cod'
  });

  const [orderStatus, setOrderStatus] = useState('');

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setOrderStatus('processing');
    
    // Generate order data
    const orderData = {
      orderId: 'ORD' + Date.now(),
      orderTime: new Date().toLocaleString(),
      totalAmount: cartTotal + 30,
      paymentMethod: formData.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment',
      customerName: formData.name,
      customerPhone: formData.phone,
      customerEmail: formData.email,
      deliveryAddress: `${formData.address}, ${formData.city}, ${formData.pincode}`,
      estimatedDelivery: '30-45 minutes',
      items: cartItems
    };
    
    // Save order data to localStorage
    localStorage.setItem('lastOrder', JSON.stringify(orderData));
    
    // Simulate order processing
    setTimeout(() => {
      setOrderStatus('success');
      clearCart();
      
      // Navigate to order success page
      setTimeout(() => {
        navigate('/order-success', { state: { orderData } });
      }, 1000);
    }, 2000);
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <div className="container">
          <motion.div 
            className="empty-checkout"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <ShoppingBag size={64} className="empty-icon" />
            <h2>Your cart is empty</h2>
            <p>Add some delicious Jigarthanda to your cart to proceed with checkout.</p>
            <Link to="/menu" className="btn-premium">
              Browse Menu
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <motion.div 
          className="page-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link to="/" className="back-link">
            <ArrowLeft size={20} />
            Back to Shopping
          </Link>
          <h1>Checkout</h1>
          <p className="subtitle">Complete your order details</p>
        </motion.div>

        <div className="checkout-layout">
          {/* Order Summary */}
          <motion.div 
            className="order-summary glass-panel"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3>Order Summary</h3>
            
            <div className="summary-items">
              {cartItems.map((item, index) => (
                <div key={index} className="summary-item">
                  <div className="item-info">
                    <span className="item-name">{item.name}</span>
                    <span className="item-qty">x{item.quantity}</span>
                  </div>
                  <span className="item-price">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="summary-divider"></div>

            <div className="summary-totals">
              <div className="total-row">
                <span>Subtotal</span>
                <span>₹{cartTotal}</span>
              </div>
              <div className="total-row">
                <span>Delivery Fee</span>
                <span>₹30</span>
              </div>
              <div className="total-row grand-total">
                <span>Total</span>
                <span>₹{cartTotal + 30}</span>
              </div>
            </div>

            <div className="delivery-info">
              <div className="info-item">
                <Truck size={16} />
                <span>Free delivery on orders above ₹500</span>
              </div>
              <div className="info-item">
                <Shield size={16} />
                <span>Secure payment guaranteed</span>
              </div>
            </div>
          </motion.div>

          {/* Checkout Form */}
          <motion.div 
            className="checkout-form-container glass-panel"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3>Delivery Information</h3>
            
            
            {orderStatus === 'processing' && (
              <div className="alert processing">
                ⏳ Processing your order...
              </div>
            )}

            <form onSubmit={handleSubmit} className="checkout-form">
              <div className="form-row">
                <div className="form-group">
                  <label>
                    <User size={16} />
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    required
                    disabled={orderStatus !== ''}
                  />
                </div>

                <div className="form-group">
                  <label>
                    <Phone size={16} />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 98765 43210"
                    required
                    disabled={orderStatus !== ''}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  disabled={orderStatus !== ''}
                />
              </div>

              <div className="form-group">
                <label>
                  <MapPin size={16} />
                  Delivery Address
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="12/433, Near Meenakshi Temple, Madurai - 625001"
                  rows="3"
                  required
                  disabled={orderStatus !== ''}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Madurai"
                    required
                    disabled={orderStatus !== ''}
                  />
                </div>

                <div className="form-group">
                  <label>Pincode</label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    placeholder="625001"
                    required
                    disabled={orderStatus !== ''}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>
                  <CreditCard size={16} />
                  Payment Method
                </label>
                <div className="payment-options">
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={handleInputChange}
                      disabled={orderStatus !== ''}
                    />
                    <span>Cash on Delivery</span>
                  </label>
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="online"
                      checked={formData.paymentMethod === 'online'}
                      onChange={handleInputChange}
                      disabled={orderStatus !== ''}
                    />
                    <span>Online Payment</span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="btn-premium w-100 place-order-btn"
                disabled={orderStatus !== ''}
              >
                {orderStatus === 'processing' ? (
                  'Placing Order...'
                ) : (
                  `Place Order • ₹${cartTotal + 30}`
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
