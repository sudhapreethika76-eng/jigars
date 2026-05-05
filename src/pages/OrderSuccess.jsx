import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { CheckCircle, Package, Truck, Clock, Phone, Mail, MapPin, ArrowLeft, Home, Receipt, User } from 'lucide-react';
import './OrderSuccess.css';

function OrderSuccess() {
  const navigate = useNavigate();
  const location = useLocation();
  const [countdown, setCountdown] = useState(10);
  const [orderData, setOrderData] = useState(null);

  useEffect(() => {
    // Get order data from location state or localStorage
    if (location.state?.orderData) {
      setOrderData(location.state.orderData);
    } else {
      // Fallback to localStorage
      const savedOrder = localStorage.getItem('lastOrder');
      if (savedOrder) {
        setOrderData(JSON.parse(savedOrder));
      }
    }
  }, [location]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate('/');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  const handleTrackOrder = () => {
    // Simulate order tracking
    alert('Order tracking feature coming soon! You can track your order using the order ID: ' + (orderData?.orderId || 'ORD' + Date.now()));
  };

  const handleContinueShopping = () => {
    navigate('/menu');
  };

  if (!orderData) {
    return (
      <div className="order-success-page">
        <div className="container">
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading order details...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="order-success-page">
      <div className="container">
        <motion.div 
          className="success-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link to="/" className="back-link">
            <ArrowLeft size={20} />
            Back to Home
          </Link>
        </motion.div>

        <motion.div 
          className="success-content"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Success Animation */}
          <motion.div 
            className="success-animation"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <div className="success-circle">
              <CheckCircle size={80} className="check-icon" />
            </div>
          </motion.div>

          {/* Success Message */}
          <motion.div 
            className="success-message"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h1>Order Placed Successfully!</h1>
            <p className="thank-you">Thank you for choosing Jigarthanda Express</p>
            <p className="confirmation-text">Your order has been confirmed and will be delivered soon</p>
          </motion.div>

          {/* Order Details Card */}
          <motion.div 
            className="order-details-card glass-panel"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="card-header">
              <Receipt size={20} />
              <h3>Order Details</h3>
            </div>
            
            <div className="order-info-grid">
              <div className="info-item">
                <span className="label">Order ID:</span>
                <span className="value order-id">{orderData.orderId}</span>
              </div>
              <div className="info-item">
                <span className="label">Order Time:</span>
                <span className="value">{orderData.orderTime}</span>
              </div>
              <div className="info-item">
                <span className="label">Total Amount:</span>
                <span className="value amount">₹{orderData.totalAmount}</span>
              </div>
              <div className="info-item">
                <span className="label">Payment Method:</span>
                <span className="value">{orderData.paymentMethod}</span>
              </div>
            </div>

            <div className="delivery-estimate">
              <div className="estimate-header">
                <Truck size={18} />
                <span>Estimated Delivery</span>
              </div>
              <div className="estimate-time">
                <Clock size={16} />
                <span>{orderData.estimatedDelivery}</span>
              </div>
            </div>
          </motion.div>

          {/* Customer Information */}
          <motion.div 
            className="customer-info-card glass-panel"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="card-header">
              <Package size={20} />
              <h3>Delivery Information</h3>
            </div>
            
            <div className="customer-details">
              <div className="detail-row">
                <User size={16} />
                <span>{orderData.customerName}</span>
              </div>
              <div className="detail-row">
                <Phone size={16} />
                <span>{orderData.customerPhone}</span>
              </div>
              {orderData.customerEmail && (
                <div className="detail-row">
                  <Mail size={16} />
                  <span>{orderData.customerEmail}</span>
                </div>
              )}
              <div className="detail-row">
                <MapPin size={16} />
                <span>{orderData.deliveryAddress}</span>
              </div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div 
            className="action-buttons"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <button 
              onClick={handleTrackOrder}
              className="btn-premium track-btn"
            >
              <Package size={18} />
              Track Order
            </button>
            
            <button 
              onClick={handleContinueShopping}
              className="btn-premium continue-btn"
            >
              <Home size={18} />
              Continue Shopping
            </button>
          </motion.div>

          {/* Auto-redirect Notice */}
          <motion.div 
            className="redirect-notice"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <p>You will be redirected to home page in <span className="countdown">{countdown}</span> seconds</p>
            <Link to="/" className="manual-redirect">
              Go to Home Now
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default OrderSuccess;
