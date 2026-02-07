import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { ordersAPI } from '../services/api';
import { useCart } from '../context/CartContext';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const OrderHistoryPage = () => {
  const { user } = useCart();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      toast.error('Please login to view order history');
      navigate('/login');
      return;
    }
    loadOrders();
  }, [user, navigate]);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const response = await ordersAPI.getByUserId();
      setOrders(response.data);
    } catch (error) {
      console.error('Error loading orders:', error);
      toast.error('Failed to load order history');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending':
        return <Badge bg="warning" className="px-3 py-2 text-dark font-weight-medium">Pending</Badge>;
      case 'confirmed':
        return <Badge bg="info" className="px-3 py-2 text-dark font-weight-medium">Confirmed</Badge>;
      case 'out_for_delivery':
        return <Badge bg="primary" className="px-3 py-2 text-white font-weight-medium">Out for Delivery</Badge>;
      case 'delivered':
        return <Badge bg="success" className="px-3 py-2 text-white font-weight-medium">Delivered</Badge>;
      case 'cancelled':
        return <Badge bg="danger" className="px-3 py-2 text-white font-weight-medium">Cancelled</Badge>;
      default:
        return <Badge bg="secondary" className="px-3 py-2 text-white font-weight-medium">Unknown</Badge>;
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading order history..." />;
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
          Order History
        </motion.h2>
        {orders.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center py-5 bg-white rounded-lg shadow-lg"
            style={{ maxWidth: '500px', margin: '0 auto' }}
          >
            <h4 style={{ 
              color: '#6c757d', 
              fontSize: '1.5rem', 
              fontWeight: '600',
              marginBottom: '1rem'
            }}>
              No orders found
            </h4>
            <p style={{ 
              color: '#6c757d', 
              fontSize: '1rem',
              marginBottom: '1.5rem'
            }}>
              Start shopping to see your orders here
            </p>
            <Button
              variant="success"
              onClick={() => navigate('/')}
              onKeyDown={(e) => { if (e.key === 'Enter') navigate('/'); }}
              className="px-5 py-2"
              style={{
                borderRadius: '50px',
                fontWeight: '500',
                transition: 'all 0.3s ease',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}
            >
              Shop Now
            </Button>
          </motion.div>
        ) : (
          <Row xs={1} sm={2} lg={3} className="g-4">
            {orders.map((order) => (
              <Col key={order._id}>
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
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                    }}
                    className="h-100"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                    }}
                  >
                    <Card.Body className="d-flex flex-column">
                      <Card.Title style={{ 
                        color: '#28A745', 
                        fontSize: '1.25rem', 
                        fontWeight: '600',
                        marginBottom: '1rem'
                      }}>
                        Order #{order._id.slice(-8)}
                      </Card.Title>
                      <Card.Text style={{ marginBottom: '0.75rem' }}>
                        <strong>Date:</strong> {new Date(order.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </Card.Text>
                      <Card.Text style={{ marginBottom: '0.75rem' }}>
                        <strong>Status:</strong> {getStatusBadge(order.status)}
                      </Card.Text>
                      <Card.Text style={{ marginBottom: '1.25rem' }}>
                        <strong>Total:</strong> ₹{order.totalAmount.toFixed(2)}
                      </Card.Text>
                      <div className="mt-auto d-flex gap-2">
                        <Button
                          variant="success"
                          size="sm"
                          onClick={() => navigate(`/track-order/${order._id}`)}
                          onKeyDown={(e) => { if (e.key === 'Enter') navigate(`/track-order/${order._id}`); }}
                          className="flex-grow-1"
                          style={{
                            borderRadius: '8px',
                            fontWeight: '500',
                            padding: '0.5rem 1rem',
                            boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
                          }}
                        >
                          Track Order
                        </Button>
                        <Button
                          variant="outline-success"
                          size="sm"
                          onClick={() => navigate(`/order-details/${order._id}`)}
                          onKeyDown={(e) => { if (e.key === 'Enter') navigate(`/order-details/${order._id}`); }}
                          className="flex-grow-1"
                          style={{
                            borderRadius: '8px',
                            fontWeight: '500',
                            padding: '0.5rem 1rem',
                            borderWidth: '2px'
                          }}
                        >
                          View Details
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </div>
  );
};

export default OrderHistoryPage;