import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const CartPage = () => {
  const { user, items, totalAmount, loading, clearCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      toast.error('Please login to view your cart');
      navigate('/login');
    }
  }, [user, navigate]);

  if (loading) {
    return <LoadingSpinner message="Loading cart..." />;
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center py-12 px-6 bg-white rounded-2xl shadow-xl max-w-md">
          <h2 className="text-3xl font-bold text-gray-600 mb-4">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">Add some items to get started</p>
          <Link to="/">
            <motion.button
              className="bg-green-600 text-white px-8 py-3 rounded-full font-medium hover:bg-green-700 transition-all duration-300 shadow-md"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Continue Shopping
            </motion.button>
          </Link>
        </div>
      </div>
    );
  }

  const handleProceedToCheckout = () => {
    navigate('/order');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 pt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">Your Cart</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {items.map((item) => (
              <motion.div
                key={item.productId._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <CartItem item={item} navigate={navigate} />
              </motion.div>
            ))}
          </div>
          <div className="lg:col-span-1">
            <motion.div
              className="bg-white rounded-2xl shadow-xl p-6 border border-gray-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h5 className="text-xl font-semibold text-green-600 mb-4">Order Summary</h5>
              <div className="flex justify-between mb-3 text-gray-700">
                <span>Subtotal</span>
                <span>₹{totalAmount}</span>
              </div>
              <div className="flex justify-between mb-3 text-gray-700">
                <span>Delivery Charges</span>
                <span className="text-green-600">Free</span>
              </div>
              <hr className="my-4 border-gray-200" />
              <div className="flex justify-between mb-4">
                <span className="font-semibold text-gray-800">Total</span>
                <span className="font-semibold text-green-600">₹{totalAmount}</span>
              </div>
              <motion.button
                className="w-full bg-green-600 text-white py-3 rounded-full font-medium hover:bg-green-700 transition-all duration-300 shadow-md"
                onClick={handleProceedToCheckout}
                onKeyDown={(e) => { if (e.key === 'Enter') handleProceedToCheckout(); }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Proceed to Checkout
              </motion.button>
              <motion.button
                className="w-full bg-transparent border border-red-600 text-red-600 py-2 rounded-full font-medium hover:bg-red-50 hover:border-red-700 transition-all duration-300 mt-3"
                onClick={() => clearCart(navigate)}
                onKeyDown={(e) => { if (e.key === 'Enter') clearCart(navigate); }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Clear Cart
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;