import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Form, Alert, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ordersAPI } from '../services/api';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const OrderPage = () => {
  const { user, items, totalAmount, clearCart } = useCart();
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState({
    name: '',
    phone: '',
    address: '',
  });
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const finalAmount = totalAmount - discount;

  useEffect(() => {
    if (!user) {
      toast.error('Please login to place an order');
      navigate('/login');
    } else {
      setUserDetails({
        name: user.name || '',
        phone: user.phone || '',
        address: user.address || '',
      });
    }
  }, [user, navigate]);

  const handleInputChange = (e) => {
    setUserDetails({ ...userDetails, [e.target.name]: e.target.value });
  };

  const handleApplyCoupon = async () => {
    if (!couponCode) {
      setError('Please enter a coupon code');
      return;
    }
    try {
      setError(null);
      const response = await ordersAPI.validateCoupon({ couponCode, subtotal: totalAmount });
      if (response.data.isValid) {
        setDiscount(response.data.discount);
        toast.success(`Coupon applied! Discount: ₹${response.data.discount}`);
      } else {
        setError('Invalid coupon');
        toast.error('Invalid coupon');
      }
    } catch (err) {
      console.error('Coupon validation error:', err);
      setError(err.response?.data?.message || 'Invalid coupon');
      toast.error(err.response?.data?.message || 'Invalid coupon');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0) {
      setError('Your cart is empty');
      return;
    }
    if (!userDetails.name || !userDetails.phone || !userDetails.address) {
      setError('Please fill all user details');
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const orderData = {
        items: items.map((item) => ({
          productId: item.productId._id,
          quantity: item.quantity,
          price: item.price,
          name: item.productId.name,
        })),
        userDetails,
        couponCode: discount > 0 ? couponCode : null,
        subtotal: totalAmount,
        totalAmount: finalAmount,
      };
      const response = await ordersAPI.create(orderData);
      clearCart(navigate);
      toast.success('Order placed successfully');
      navigate(`/payment/${response.data._id}`);
    } catch (error) {
      console.error('Error creating order:', error);
      setError(error.response?.data?.message || 'Failed to place order. Please try again.');
      toast.error(error.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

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
          Place Your Order
        </motion.h2>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Alert variant="danger" className="rounded-lg shadow-sm">
              {error}
            </Alert>
          </motion.div>
        )}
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
                  backgroundColor: '#fff',
                  marginBottom: '24px'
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
                  {items.length === 0 ? (
                    <p style={{ color: '#6c757d', fontSize: '1rem' }}>
                      Your cart is empty
                    </p>
                  ) : (
                    <>
                      {items.map((item) => (
                        <div key={item.productId._id} className="d-flex justify-content-between mb-3">
                          <span style={{ fontSize: '1rem', color: '#343a40' }}>
                            {item.productId.name} x{item.quantity}
                          </span>
                          <span style={{ fontSize: '1rem', color: '#343a40' }}>
                            ₹{(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                      <hr style={{ borderColor: '#e9ecef' }} />
                      <div className="d-flex justify-content-between mb-2">
                        <span style={{ fontSize: '1rem', fontWeight: '500' }}>Subtotal</span>
                        <span style={{ fontSize: '1rem' }}>₹{totalAmount.toFixed(2)}</span>
                      </div>
                      {discount > 0 && (
                        <div className="d-flex justify-content-between mb-2 text-success">
                          <span style={{ fontSize: '1rem', fontWeight: '500' }}>Discount</span>
                          <span style={{ fontSize: '1rem' }}>-₹{discount.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="d-flex justify-content-between">
                        <strong style={{ fontSize: '1.1rem', fontWeight: '600' }}>Total</strong>
                        <strong style={{ fontSize: '1.1rem', color: '#28A745' }}>
                          ₹{finalAmount.toFixed(2)}
                        </strong>
                      </div>
                    </>
                  )}
                </Card.Body>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' }}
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
                    marginBottom: '1.25rem'
                  }}>
                    Apply Coupon
                  </h4>
                  <Form.Group className="mb-3 d-flex align-items-center">
                    <Form.Control
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      placeholder="Enter coupon code (e.g., FLAT10)"
                      style={{ 
                        borderColor: '#28A745',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        padding: '0.75rem'
                      }}
                      className="me-2"
                    />
                    <Button
                      variant="success"
                      onClick={handleApplyCoupon}
                      onKeyDown={(e) => { if (e.key === 'Enter') handleApplyCoupon(); }}
                      disabled={loading}
                      style={{
                        borderRadius: '8px',
                        fontWeight: '500',
                        padding: '0.75rem 1.5rem',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      Apply
                    </Button>
                  </Form.Group>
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
                    User Details
                  </h4>
                  <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ fontWeight: '500', color: '#343a40' }}>
                        Name
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={userDetails.name}
                        onChange={handleInputChange}
                        required
                        style={{ 
                          borderColor: '#28A745',
                          borderRadius: '8px',
                          fontSize: '1rem',
                          padding: '0.75rem'
                        }}
                      />
                    </Form.Group>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ fontWeight: '500', color: '#343a40' }}>
                        Phone
                      </Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        value={userDetails.phone}
                        onChange={handleInputChange}
                        required
                        style={{ 
                          borderColor: '#28A745',
                          borderRadius: '8px',
                          fontSize: '1rem',
                          padding: '0.75rem'
                        }}
                      />
                    </Form.Group>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ fontWeight: '500', color: '#343a40' }}>
                        Delivery Address
                      </Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={4}
                        name="address"
                        value={userDetails.address}
                        onChange={handleInputChange}
                        required
                        style={{ 
                          borderColor: '#28A745',
                          borderRadius: '8px',
                          fontSize: '1rem',
                          padding: '0.75rem'
                        }}
                      />
                    </Form.Group>
                    <Button
                      variant="success"
                      type="submit"
                      className="w-100"
                      disabled={loading}
                      onKeyDown={(e) => { if (e.key === 'Enter') handleSubmit(e); }}
                      style={{
                        borderRadius: '8px',
                        fontWeight: '500',
                        padding: '0.75rem',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      {loading ? 'Placing Order...' : 'Proceed to Payment'}
                    </Button>
                  </Form>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default OrderPage;