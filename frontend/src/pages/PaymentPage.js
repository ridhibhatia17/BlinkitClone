import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Alert, Card } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ordersAPI, paymentAPI } from '../services/api';
import RazorpayPayment from '../components/RazorpayPayment';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const PaymentPage = () => {
  const { orderId } = useParams();
  const { user } = useCart();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [razorpayKeyId, setRazorpayKeyId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user) {
      toast.error('Please login to proceed with payment');
      navigate('/login');
      return;
    }
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const [orderRes, keysRes] = await Promise.all([
          ordersAPI.getById(orderId),
          paymentAPI.getKeys()
        ]);
        setOrder(orderRes.data);
        setRazorpayKeyId(keysRes.data.razorpayKeyId);
      } catch (error) {
        console.error('Error loading payment data:', error);
        const errorMessage = error.response?.data?.message || 'Failed to load payment details';
        setError(errorMessage);
        toast.error(errorMessage);
        if (error.response?.status === 401) {
          toast.error('Session expired. Please login again.');
          navigate('/login');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user, navigate, orderId]);

  if (loading) {
    return <LoadingSpinner message="Loading payment details..." />;
  }

  if (!order || !razorpayKeyId || error) {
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
          >
            <Alert 
              variant="danger" 
              className="rounded-lg shadow-sm"
              style={{ maxWidth: '500px', margin: '0 auto' }}
            >
              {error || 'Order or payment details not found'}
            </Alert>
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
          Payment for Order #{order._id.slice(-8)}
        </motion.h2>
        <Row className="g-4">
          <Col md={6}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <Card 
                style={{ 
                  border: '2px solid #FFD700',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  backgroundColor: '#fff'
                }}
                className="h-100"
              >
                <Card.Body>
                  <h4 style={{ 
                    color: '#28A745', 
                    fontSize: '1.5rem', 
                    fontWeight: '600',
                    marginBottom: '1.25rem'
                  }}>
                    Order Summary
                  </h4>
                  {order.items.length === 0 ? (
                    <p style={{ color: '#6c757d', fontSize: '1rem' }}>
                      No items in this order
                    </p>
                  ) : (
                    <>
                      {order.items.map((item, idx) => (
                        <div key={idx} className="d-flex justify-content-between mb-3">
                          <span style={{ fontSize: '1rem', color: '#343a40' }}>
                            {item.name} x{item.quantity}
                          </span>
                          <span style={{ fontSize: '1rem', color: '#343a40' }}>
                            ₹{(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                      <hr style={{ borderColor: '#e9ecef' }} />
                      <div className="d-flex justify-content-between mb-2">
                        <span style={{ fontSize: '1rem', fontWeight: '500' }}>Subtotal</span>
                        <span style={{ fontSize: '1rem' }}>₹{order.subtotal.toFixed(2)}</span>
                      </div>
                      {order.discount > 0 && (
                        <div className="d-flex justify-content-between mb-2 text-success">
                          <span style={{ fontSize: '1rem', fontWeight: '500' }}>Discount</span>
                          <span style={{ fontSize: '1rem' }}>-₹{order.discount.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="d-flex justify-content-between">
                        <strong style={{ fontSize: '1.1rem', fontWeight: '600' }}>Total</strong>
                        <strong style={{ fontSize: '1.1rem', color: '#28A745' }}>
                          ₹{order.totalAmount.toFixed(2)}
                        </strong>
                      </div>
                    </>
                  )}
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
          <Col md={6}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <Card 
                style={{ 
                  border: '2px solid #FFD700',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  backgroundColor: '#fff'
                }}
                className="h-100"
              >
                <Card.Body>
                  <h4 style={{ 
                    color: '#28A745', 
                    fontSize: '1.5rem', 
                    fontWeight: '600',
                    marginBottom: '1.25rem'
                  }}>
                    Make Payment
                  </h4>
                  <RazorpayPayment
                    orderId={orderId}
                    amount={order.totalAmount}
                    razorpayKeyId={razorpayKeyId}
                    onSuccess={() => {
                      toast.success('Payment successful!');
                      navigate(`/order-confirmation/${orderId}`);
                    }}
                    onError={(err) => {
                      setError(err);
                      toast.error('Payment failed: ' + err);
                    }}
                  />
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default PaymentPage;