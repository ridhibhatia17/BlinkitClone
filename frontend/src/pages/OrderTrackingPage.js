import React, { useState, useEffect, useCallback } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { deliveryAPI } from '../services/api';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const OrderTrackingPage = () => {
  const { orderId } = useParams();
  const { user } = useCart();
  const navigate = useNavigate();
  const [trackingInfo, setTrackingInfo] = useState(null);
  const [countdown, setCountdown] = useState(null);

  const loadTracking = useCallback(async () => {
    try {
      const response = await deliveryAPI.track(orderId);
      setTrackingInfo(response.data);
    } catch (error) {
      console.error('Error loading tracking:', error);
      toast.error('Failed to load order tracking');
      setTrackingInfo(null); // Ensure trackingInfo is null on error
    }
  }, [orderId]);

  useEffect(() => {
    if (!user) {
      toast.error('Please login to track your order');
      navigate('/login');
      return;
    }
    loadTracking();

    // Poll every 10 seconds for updates
    const interval = setInterval(loadTracking, 10000);
    return () => clearInterval(interval);
  }, [user, navigate, loadTracking]);

  useEffect(() => {
    if (trackingInfo?.status === 'confirmed') {
      // Start 3-minute countdown
      const startTime = Date.now();
      const threeMinutes = 3 * 60 * 1000; // 3 minutes in ms
      const timer = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(0, threeMinutes - elapsed);
        if (remaining <= 0) {
          setCountdown(null);
          clearInterval(timer);
        } else {
          const minutes = Math.floor(remaining / 60000);
          const seconds = Math.floor((remaining % 60000) / 1000);
          setCountdown(`${minutes}:${seconds.toString().padStart(2, '0')}`);
        }
      }, 1000);
      return () => clearInterval(timer);
    } else {
      setCountdown(null);
    }
  }, [trackingInfo?.status]);

  useEffect(() => {
    if (trackingInfo?.status === 'out_for_delivery') {
      // Simulate status change to 'delivered' after 10-15 minutes
      const delay = Math.floor(Math.random() * (900000 - 600000 + 1)) + 600000; // Random delay between 10-15 minutes
      const timer = setTimeout(() => {
        setTrackingInfo((prev) => ({
          ...prev,
          status: 'delivered',
          estimatedDelivery: new Date(Date.now()).toISOString() // Update estimated delivery to now
        }));
        toast.success('Order has been delivered!');
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [trackingInfo?.status]);

  const getTrackingSteps = () => {
    const steps = [
      { status: 'pending', label: 'Order Placed' },
      { status: 'confirmed', label: 'Order Confirmed' },
      { status: 'out_for_delivery', label: 'Out for Delivery' },
      { status: 'delivered', label: 'Delivered' },
    ];
    const currentStepIndex = steps.findIndex((step) => step.status === trackingInfo?.status) || 0;
    return steps.map((step, index) => ({
      ...step,
      completed: index < currentStepIndex,
      active: index === currentStepIndex,
    }));
  };

  const formatEstimatedDelivery = (estimated) => {
    if (!estimated || estimated === 'Waiting for assignment') {
      return estimated;
    }
    const date = new Date(estimated);
    if (isNaN(date.getTime())) {
      return 'Not available';
    }
    return date.toLocaleString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit', 
      hour12: true,
      month: 'short',
      day: 'numeric'
    });
  };

  if (!trackingInfo) {
    return (
      <div style={{ 
        background: 'linear-gradient(to bottom right, #f8f9fa, #e9ecef)', 
        minHeight: '100vh', 
        paddingTop: '100px',
        paddingBottom: '40px'
      }}>
        <Container>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-center"
            style={{ maxWidth: '500px', margin: '0 auto' }}
          >
            <h4 style={{ 
              color: '#dc3545', 
              fontSize: '1.5rem', 
              fontWeight: '600',
              marginBottom: '1.5rem'
            }}>
              Order not found
            </h4>
            <button
              onClick={() => navigate('/')}
              style={{
                backgroundColor: '#28A745',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '500',
                padding: '0.75rem 1.5rem',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#218838'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#28A745'}
            >
              Go Home
            </button>
          </motion.div>
        </Container>
      </div>
    );
  }

  return (
    <div style={{ 
      background: 'linear-gradient(to bottom right, #f8f9fa, #e9ecef)', 
      minHeight: '100vh', 
      paddingTop: '100px',
      paddingBottom: '40px'
    }}>
      <Container>
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-5"
          style={{ 
            color: '#28A745', 
            fontSize: '2.5rem', 
            fontWeight: '700',
            letterSpacing: '-0.025em'
          }}
        >
          Track Order #{trackingInfo.orderId.slice(-8)}
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <Card 
            style={{ 
              border: '2px solid #FFD700',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              backgroundColor: '#fff',
              marginBottom: '24px'
            }}
          >
            <Card.Body>
              <h4 style={{ 
                color: '#28A745', 
                fontSize: '1.5rem', 
                fontWeight: '600',
                marginBottom: '1.5rem'
              }}>
                Order Progress
              </h4>
              <div style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '1.5rem', 
                padding: '1rem 0'
              }}>
                {getTrackingSteps().map((step, index) => (
                  <div 
                    key={step.status} 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      position: 'relative',
                      paddingLeft: '3rem'
                    }}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      style={{
                        position: 'absolute',
                        left: '0',
                        width: '2rem',
                        height: '2rem',
                        borderRadius: '50%',
                        backgroundColor: step.completed || step.active ? '#28A745' : '#e9ecef',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1rem',
                        fontWeight: '600',
                        boxShadow: step.completed || step.active ? '0 2px 6px rgba(0,0,0,0.1)' : 'none'
                      }}
                    >
                      {step.completed || step.active ? '✔' : index + 1}
                    </motion.div>
                    <div style={{ 
                      flex: 1, 
                      padding: '0.5rem 0',
                      color: step.completed || step.active ? '#28A745' : '#6c757d',
                      fontWeight: step.completed || step.active ? '600' : '400',
                      fontSize: '1rem'
                    }}>
                      {step.label}
                    </div>
                    {index < getTrackingSteps().length - 1 && (
                      <div style={{
                        position: 'absolute',
                        left: '1rem',
                        top: '2.5rem',
                        width: '2px',
                        height: '1.5rem',
                        backgroundColor: step.completed ? '#28A745' : '#e9ecef'
                      }}></div>
                    )}
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2, ease: 'easeOut' }}
        >
          <Card 
            style={{ 
              border: '2px solid #FFD700',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              backgroundColor: '#fff'
            }}
          >
            <Card.Body>
              <h4 style={{ 
                color: '#28A745', 
                fontSize: '1.5rem', 
                fontWeight: '600',
                marginBottom: '1.5rem'
              }}>
                Delivery Details
              </h4>
              <p style={{ fontSize: '1rem', color: '#343a40', marginBottom: '0.75rem' }}>
                <strong>Status:</strong> {trackingInfo.status.charAt(0).toUpperCase() + trackingInfo.status.slice(1).replace(/_/g, ' ')}
              </p>
              <p style={{ fontSize: '1rem', color: '#343a40', marginBottom: '0.75rem' }}>
                <strong>Estimated Delivery:</strong>{' '}
                {trackingInfo.status === 'confirmed' && countdown ? (
                  <span style={{ color: '#28A745', fontWeight: '600' }}>
                    Assigning delivery partner in {countdown}
                  </span>
                ) : (
                  formatEstimatedDelivery(trackingInfo.estimatedDelivery)
                )}
              </p>
              {trackingInfo.deliveryPartner && (
                <>
                  <h6 style={{ 
                    color: '#28A745', 
                    fontSize: '1.1rem', 
                    fontWeight: '600',
                    marginBottom: '0.75rem',
                    marginTop: '1rem'
                  }}>
                    Delivery Partner
                  </h6>
                  <p style={{ fontSize: '1rem', color: '#343a40', marginBottom: '0.75rem' }}>
                    <strong>Name:</strong> {trackingInfo.deliveryPartner.name}
                  </p>
                  <p style={{ fontSize: '1rem', color: '#343a40', marginBottom: '0.75rem' }}>
                    <strong>Phone:</strong> {trackingInfo.deliveryPartner.phone}
                  </p>
                </>
              )}
            </Card.Body>
          </Card>
        </motion.div>
      </Container>
    </div>
  );
};

export default OrderTrackingPage;