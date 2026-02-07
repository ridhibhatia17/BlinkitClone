import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';
import { useCart } from '../context/CartContext';
import { productsAPI } from '../services/api';
import CartSidebar from './CartSidebar';
import { toast } from 'react-toastify';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productsAPI.getAll();
        setProducts(response.data);
        const uniqueCategories = ['All', ...new Set(response.data.map((p) => p.category))];
        setCategories(uniqueCategories);
      } catch (error) {
        console.error('Error fetching products:', error);
        toast.error('Failed to load products');
      }
    };

    fetchProducts();

    const handleSearch = (e) => {
      setProducts(e.detail);
    };

    window.addEventListener('searchResults', handleSearch);
    return () => window.removeEventListener('searchResults', handleSearch);
  }, []);

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter((p) => p.category === selectedCategory);

  return (
    <div style={{ marginTop: '80px', backgroundColor: '#fffbeb', minHeight: '100vh' }}>
      <Container>
        <div className="category-filter mb-4">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'success' : 'outline-success'}
              className="category-btn"
              onClick={() => setSelectedCategory(category)}
              style={{ margin: '5px' }}
            >
              {category}
            </Button>
          ))}
        </div>
        <Row className="product-grid">
          {filteredProducts.map((product) => (
            <Col key={product._id} xs={12} sm={6} md={4} lg={3} className="mb-4">
              <Card className="product-card" style={{ backgroundColor: '#fff' }}>
                <Card.Img
                  variant="top"
                  src={product.image}
                  className="product-image"
                />
                <Card.Body>
                  <Card.Title style={{ color: '#28A745', fontSize: '1.1rem' }}>{product.name}</Card.Title>
                  <Card.Text className="text-muted" style={{ fontSize: '0.9rem' }}>
                    {product.description}
                  </Card.Text>
                  <Card.Text style={{ color: '#28A745', fontWeight: 'bold' }}>
                    ₹{product.price}
                  </Card.Text>
                  <Button
                    variant="success"
                    onClick={() => addToCart(product, 1)}
                    style={{ backgroundColor: '#28A745', borderColor: '#28A745' }}
                  >
                    Add to Cart
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
      <CartSidebar />
    </div>
  );
};

export default Home;