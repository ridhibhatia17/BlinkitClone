import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { productsAPI } from '../services/api';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

const banners = [
  {
    image: 'https://plus.unsplash.com/premium_photo-1682090260563-191f8160ca48?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGRlbGl2ZXJpbmd8ZW58MHx8MHx8fDA%3D',
    text: 'Fresh Groceries Delivered in 10 Minutes!',
    cta: 'Shop Now',
  },
  {
    image: 'https://plus.unsplash.com/premium_photo-1682145409553-75a35479e3cc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    text: 'Explore Our Organic Range',
    cta: 'Discover Now',
  },
];

const HomePage = () => {
  const navigate = useNavigate();
  const { addToCart, user } = useCart();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [categories, setCategories] = useState(['All']);
  const [currentBanner, setCurrentBanner] = useState(0);

  useEffect(() => {
    loadProducts();
    window.addEventListener('searchResults', handleSearchResults);
    const bannerInterval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => {
      window.removeEventListener('searchResults', handleSearchResults);
      clearInterval(bannerInterval);
    };
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await productsAPI.getAll();
      const productsData = response.data;
      setProducts(productsData);
      setFilteredProducts(productsData);
      const uniqueCategories = ['All', ...new Set(productsData.map((product) => product.category))];
      setCategories(uniqueCategories.sort());
    } catch (error) {
      console.error('Error loading products:', error);
      setError('Failed to load products. Please try again later.');
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleSearchResults = (event) => {
    setFilteredProducts(event.detail || []);
    setSelectedCategory('All');
  };

  const filterByCategory = (category) => {
    setSelectedCategory(category);
    if (category === 'All') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter((product) => product.category === category));
    }
  };

  const handleAddToCart = (product, quantity) => {
    console.log('Adding to cart:', { product, quantity }); // Debug log
    addToCart(product, quantity, navigate);
  };

  if (loading) {
    return <LoadingSpinner message="Loading products..." />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md">
          <h4 className="text-red-600 text-2xl font-semibold mb-6">{error}</h4>
          <button
            onClick={loadProducts}
            className="bg-green-600 text-white px-8 py-3 rounded-full hover:bg-green-700 transition-all duration-300 font-medium"
            aria-label="Retry loading products"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Banner */}
      <div className="relative overflow-hidden h-72 md:h-96 lg:h-[500px]">
        <AnimatePresence>
          <motion.div
            key={currentBanner}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${banners[currentBanner].image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20 flex items-center justify-center">
              <div className="text-center text-white px-4">
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 drop-shadow-lg">
                  {banners[currentBanner].text}
                </h2>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Category Carousel */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Shop by Category</h2>
        <div className="flex overflow-x-auto space-x-3 pb-4 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-green-200 scrollbar-track-gray-100">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => filterByCategory(category)}
              className={`flex-shrink-0 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 snap-start ${
                selectedCategory === category
                  ? 'bg-green-600 text-white shadow-md'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-green-50 hover:border-green-300'
              }`}
              aria-label={`Filter by ${category}`}
            >
              {category} ({category === 'All' ? products.length : products.filter(p => p.category === category).length})
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          {selectedCategory === 'All' ? 'All Products' : selectedCategory} ({filteredProducts.length})
        </h2>
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl shadow-md">
            <h4 className="text-gray-600 text-xl font-medium">No products found</h4>
            <p className="text-gray-500 mt-2">Try selecting a different category or search again</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard product={product} addToCart={handleAddToCart} />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Order History Button */}
      {user && (
        <Link to="/order-history">
          <motion.button
            className="fixed bottom-8 left-8 bg-green-600 text-white p-4 rounded-full shadow-xl hover:bg-green-700 transition-all duration-300"
            title="Order History"
            aria-label="View order history"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Clock className="w-6 h-6" />
          </motion.button>
        </Link>
      )}
    </div>
  );
};

export default HomePage;