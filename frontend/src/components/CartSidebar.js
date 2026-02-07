import React from 'react';
import { Offcanvas, Button, Container } from 'react-bootstrap';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import CartItem from './CartItem';

const CartSidebar = () => {
  const { items, totalAmount, isCartOpen, setCartOpen, clearCart } = useCart();
  const navigate = useNavigate();

  return (
    <Offcanvas
      show={isCartOpen}
      onHide={() => setCartOpen(false)}
      placement="end"
      style={{ width: '400px', backgroundColor: '#fff' }}
    >
      <Offcanvas.Header style={{ borderBottom: '2px solid #FFD700' }}>
        <Offcanvas.Title style={{ color: '#28A745' }}>Your Cart</Offcanvas.Title>
        <Button variant="link" onClick={() => setCartOpen(false)} style={{ color: '#dc3545' }}>
          ✕
        </Button>
      </Offcanvas.Header>
      <Offcanvas.Body style={{ padding: '0' }}>
        <Container>
          {items.length === 0 ? (
            <div className="empty-state">
              <p>Your cart is empty</p>
            </div>
          ) : (
            <>
              {items.map((item) => (
                <CartItem key={item.productId._id} item={item} navigate={navigate} />
              ))}
              <div className="total-section" style={{ borderTop: '1px solid #dee2e6', padding: '15px 0' }}>
                <div className="d-flex justify-content-between mb-3">
                  <strong style={{ color: '#28A745' }}>Total</strong>
                  <strong style={{ color: '#28A745' }}>₹{totalAmount}</strong>
                </div>
                <Button
                  variant="success"
                  as={Link}
                  to="/order"
                  className="w-100 mb-2"
                  style={{ backgroundColor: '#28A745', borderColor: '#28A745' }}
                  onClick={() => setCartOpen(false)}
                >
                  Proceed to Checkout
                </Button>
                <Button
                  variant="outline-danger"
                  className="w-100"
                  onClick={() => clearCart(navigate)}
                >
                  Clear Cart
                </Button>
              </div>
            </>
          )}
        </Container>
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default CartSidebar;