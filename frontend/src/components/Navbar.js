import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { productsAPI } from '../services/api';
import { toast } from 'react-toastify';
import { MapPin, Search, User, ShoppingCart, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const searchSuggestions = ['bread', 'milk', 'shampoo', 'fruits', 'rice'];

const NavBar = () => {
  const { user, logout, cartItemCount } = useCart();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('Detecting location...');
  const [searchLoading, setSearchLoading] = useState(false);
  const [currentSuggestion, setCurrentSuggestion] = useState(0);

  useEffect(() => {
    const cachedLocation = localStorage.getItem('userLocation');
    if (cachedLocation) {
      setLocation(cachedLocation);
      return;
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${position.coords.latitude}&lon=${position.coords.longitude}&zoom=18&addressdetails=1`
            );
            if (!response.ok) throw new Error('Location fetch failed');
            const data = await response.json();
            const locationName =
              data.address.city ||
              data.address.town ||
              data.address.village ||
              data.address.suburb ||
              data.address.neighbourhood ||
              data.address.state ||
              'Unknown Location';
            setLocation(locationName);
            localStorage.setItem('userLocation', locationName);
          } catch (error) {
            console.error('Error fetching location:', error);
            setLocation('Unknown Location');
            localStorage.setItem('userLocation', 'Unknown Location');
          }
        },
        (error) => {
          console.error('Geolocation error:', error);
          setLocation('Unknown Location');
          localStorage.setItem('userLocation', 'Unknown Location');
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    } else {
      setLocation('Location Not Supported');
      localStorage.setItem('userLocation', 'Location Not Supported');
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSuggestion((prev) => (prev + 1) % searchSuggestions.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      toast.error('Please enter a search term');
      return;
    }
    try {
      setSearchLoading(true);
      const response = await productsAPI.search(searchQuery.trim());
      const searchResults = response.data;
      const event = new CustomEvent('searchResults', { detail: searchResults });
      window.dispatchEvent(event);
      navigate('/');
    } catch (error) {
      console.error('Search error:', error.response?.data || error.message);
      toast.error(error.response?.data?.message || 'Failed to search products');
    } finally {
      setSearchLoading(false);
    }
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="text-3xl font-bold text-green-600 hover:text-green-700 transition-colors duration-300">
            Blinkit
          </Link>

          {/* Location */}
          <div className="flex items-center space-x-2">
            <MapPin className="text-green-600 w-6 h-6" />
            <span className="text-gray-700 text-sm font-medium">{location}</span>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 mx-6 max-w-xl">
            <div className="relative flex items-center">
              <input
                type="search"
                placeholder=""
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full py-3 px-12 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50 text-gray-800 placeholder-gray-400 transition-all duration-300"
                disabled={searchLoading}
                aria-label="Search products"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
              <AnimatePresence mode="wait">
                {!searchQuery && (
                  <motion.span
                    key={currentSuggestion}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="absolute left-12 text-gray-400 pointer-events-none text-sm flex items-center h-full"
                  >
                    Search "{searchSuggestions[currentSuggestion]}"
                  </motion.span>
                )}
              </AnimatePresence>
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-green-600 text-white px-5 py-2 rounded-full hover:bg-green-700 transition-all duration-300 font-medium"
                disabled={searchLoading}
                aria-label="Search"
              >
                {searchLoading ? 'Searching...' : 'Search'}
              </button>
            </div>
          </form>

          {/* User and Cart */}
          <div className="flex items-center space-x-6">
            {user ? (
              <>
                <Link
                  to="/profile"
                  className="flex items-center space-x-2 text-gray-700 hover:text-green-600 transition-colors duration-300"
                >
                  <User className="w-5 h-5" />
                  <span className="text-sm font-medium">{user.name}</span>
                </Link>
                <button
                  onClick={() => logout(navigate)}
                  className="flex items-center space-x-2 text-gray-700 hover:text-red-600 transition-colors duration-300"
                  aria-label="Logout"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="text-sm font-medium">Logout</span>
                </button>
                <Link
                  to="/cart"
                  className="relative flex items-center space-x-2 text-gray-700 hover:text-green-600 transition-colors duration-300"
                >
                  <ShoppingCart className="w-6 h-6" />
                  <span className="text-sm font-medium">Cart</span>
                  {cartItemCount > 0 && (
                    <motion.span
                      className="absolute -top-3 -right-3 bg-red-600 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center shadow-md"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    >
                      {cartItemCount}
                    </motion.span>
                  )}
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-green-600 transition-colors duration-300 text-sm font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="text-gray-700 hover:text-green-600 transition-colors duration-300 text-sm font-medium"
                >
                  Signup
                </Link>
                <Link
                  to="/cart"
                  className="relative flex items-center space-x-2 text-gray-700 hover:text-green-600 transition-colors duration-300"
                >
                  <ShoppingCart className="w-6 h-6" />
                  <span className="text-sm font-medium">Cart</span>
                  {cartItemCount > 0 && (
                    <motion.span
                      className="absolute -top-3 -right-3 bg-red-600 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center shadow-md"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    >
                      {cartItemCount}
                    </motion.span>
                  )}
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;