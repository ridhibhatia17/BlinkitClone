import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ordersAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { motion } from 'framer-motion';

const OrderConfirmationPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrder();
  }, [orderId]);

  const loadOrder = async () => {
    try {
      const response = await ordersAPI.getById(orderId);
      setOrder(response.data);
    } catch (error) {
      console.error('Error loading order:', error);
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading order details..." />;
  }

  if (!order) {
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
              color: '#6c757d', 
              fontSize: '1.5rem', 
              fontWeight: '600',
              marginBottom: '1.5rem'
            }}>
              Order not found
            </h4>
            <Button
              variant="success"
              onClick={() => navigate('/')}
              style={{
                borderRadius: '8px',
                fontWeight: '500',
                padding: '0.75rem 1.5rem',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease'
              }}
            >
              Go Home
            </Button>
          </motion.div>
        </Container>
      </div>
    );
  }

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { variant: 'warning', text: 'Pending', textColor: '#343a40' },
      confirmed: { variant: 'info', text: 'Confirmed', textColor: '#343a40' },
      out_for_delivery: { variant: 'primary', text: 'Out for Delivery', textColor: '#fff' },
      delivered: { variant: 'success', text: 'Delivered', textColor: '#fff' },
      cancelled: { variant: 'danger', text: 'Cancelled', textColor: '#fff' }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    return (
      <Badge 
        bg={config.variant} 
        style={{ 
          padding: '0.5rem 1rem', 
          fontSize: '0.9rem', 
          fontWeight: '500', 
          color: config.textColor 
        }}
      >
        {config.text}
      </Badge>
    );
  };

  return (
    <div style={{ 
      background: 'linear-gradient(to bottom right, #f8f9fa, #e9ecef)', 
      minHeight: '100vh', 
      paddingTop: '100px',
      paddingBottom: '40px'
    }}>
      <Container>
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="order-confirmation text-center mb-5"
        >
          <motion.div 
            className="success-icon" 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{ fontSize: '3rem', marginBottom: '1rem' }}
          >
            ✅
          </motion.div>
          <h2 style={{ 
            color: '#28A745', 
            fontSize: '2.5rem', 
            fontWeight: '700',
            letterSpacing: '-0.025em',
            marginBottom: '1rem'
          }}>
            Order Placed Successfully!
          </h2>
          <p style={{ 
            color: '#6c757d', 
            fontSize: '1.25rem', 
            fontWeight: '400',
            marginBottom: '1.5rem'
          }}>
            Thank you for your order. We'll deliver your items as soon as possible.
          </p>
        </motion.div>

        <Row>
          <Col md={8} className="mx-auto">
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
                <Card.Header 
                  className="d-flex justify-content-between align-items-center"
                  style={{ backgroundColor: '#f8f9fa' }}
                >
                  <h5 style={{ 
                    color: '#28A745', 
                    fontSize: '1.5rem', 
                    fontWeight: '600',
                    margin: 0
                  }}>
                    Order Details
                  </h5>
                  {getStatusBadge(order.status)}
                </Card.Header>
                <Card.Body>
                  <Row>
                    <Col md={6}>
                      <p style={{ fontSize: '1rem', marginBottom: '0.75rem', color: '#343a40' }}>
                        <strong>Order ID:</strong> {order._id.slice(-8)}
                      </p>
                      <p style={{ fontSize: '1rem', marginBottom: '0.75rem', color: '#343a40' }}>
                        <strong>Order Date:</strong> {new Date(order.createdAt).toLocaleString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                      <p style={{ fontSize: '1rem', marginBottom: '0.75rem', color: '#343a40' }}>
                        <strong>Payment ID:</strong> {order.paymentId || 'Processing'}
                      </p>
                    </Col>
                    <Col md={6}>
                      <p style={{ fontSize: '1rem', marginBottom: '0.75rem', color: '#343a40' }}>
                        <strong>Customer:</strong> {order.userDetails.name}
                      </p>
                      <p style={{ fontSize: '1rem', marginBottom: '0.75rem', color: '#343a40' }}>
                        <strong>Phone:</strong> {order.userDetails.phone}
                      </p>
                      <p style={{ fontSize: '1rem', marginBottom: '0.75rem', color: '#343a40' }}>
                        <strong>Address:</strong> {order.userDetails.address}
                      </p>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' }}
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
                <Card.Header style={{ backgroundColor: '#f8f9fa' }}>
                  <h5 style={{ 
                    color: '#28A745', 
                    fontSize: '1.5rem', 
                    fontWeight: '600',
                    margin: 0
                  }}>
                    Order Items
                  </h5>
                </Card.Header>
                <Card.Body>
                  {order.items.map((item, index) => (
                    <div 
                      key={index} 
                      className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom"
                      style={{ borderColor: '#e9ecef' }}
                    >
                      <div>
                        <h6 style={{ 
                          fontSize: '1rem', 
                          fontWeight: '600', 
                          color: '#343a40',
                          marginBottom: '0.25rem'
                        }}>
                          {item.name}
                        </h6>
                        <small style={{ color: '#6c757d', fontSize: '0.875rem' }}>
                          Quantity: {item.quantity}
                        </small>
                      </div>
                      <div className="text-end">
                        <div style={{ 
                          fontSize: '1rem', 
                          fontWeight: '600', 
                          color: '#343a40'
                        }}>
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </div>
                        <small style={{ color: '#6c757d', fontSize: '0.875rem' }}>
                          ₹{item.price.toFixed(2)} each
                        </small>
                      </div>
                    </div>
                  ))}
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
                  backgroundColor: '#fff',
                  marginBottom: '24px'
                }}
              >
                <Card.Header style={{ backgroundColor: '#f8f9fa' }}>
                  <h5 style={{ 
                    color: '#28A745', 
                    fontSize: '1.5rem', 
                    fontWeight: '600',
                    margin: 0
                  }}>
                    Payment Summary
                  </h5>
                </Card.Header>
                <Card.Body>
                  <div className="d-flex justify-content-between mb-2">
                    <span style={{ fontSize: '1rem', fontWeight: '500', color: '#343a40' }}>
                      Subtotal:
                    </span>
                    <span style={{ fontSize: '1rem', color: '#343a40' }}>
                      ₹{order.subtotal.toFixed(2)}
                    </span>
                  </div>
                  {order.discount > 0 && (
                    <div className="d-flex justify-content-between mb-2 text-success">
                      <span style={{ fontSize: '1rem', fontWeight: '500' }}>
                        Discount ({order.couponCode}):
                      </span>
                      <span style={{ fontSize: '1rem' }}>-₹{order.discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="d-flex justify-content-between mb-2">
                    <span style={{ fontSize: '1rem', fontWeight: '500', color: '#343a40' }}>
                      Delivery Fee:
                    </span>
                    <span style={{ fontSize: '1rem', color: '#28A745' }}>FREE</span>
                  </div>
                  <hr style={{ borderColor: '#e9ecef' }} />
                  <div className="d-flex justify-content-between">
                    <strong style={{ fontSize: '1.1rem', fontWeight: '600', color: '#343a40' }}>
                      Total Paid:
                    </strong>
                    <strong style={{ fontSize: '1.1rem', color: '#28A745' }}>
                      ₹{order.totalAmount.toFixed(2)}
                    </strong>
                  </div>
                </Card.Body>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3, ease: 'easeOut' }}
              className="text-center"
            >
              <div className="d-grid gap-2 d-md-flex justify-content-md-center mb-4">
                <Link to={`/track-order/${order._id}`}>
                  <Button 
                    variant="success" 
                    size="lg"
                    style={{
                      borderRadius: '8px',
                      fontWeight: '500',
                      padding: '0.75rem 1.5rem',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    Track Your Order
                  </Button>
                </Link>
                <Link to="/">
                  <Button 
                    variant="outline-success" 
                    size="lg"
                    style={{
                      borderRadius: '8px',
                      fontWeight: '500',
                      padding: '0.75rem 1.5rem',
                      borderWidth: '2px',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    Continue Shopping
                  </Button>
                </Link>
              </div>
              <div>
                <p style={{ 
                  color: '#6c757d', 
                  fontSize: '0.9rem', 
                  marginBottom: '0.5rem'
                }}>
                  📞 Need help? Contact us at <strong>+91 1234567890</strong>
                </p>
                <p style={{ 
                  color: '#6c757d', 
                  fontSize: '0.9rem', 
                  marginBottom: 0
                }}>
                  📧 Email: <strong>support@blinkitclone.com</strong>
                </p>
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default OrderConfirmationPage;