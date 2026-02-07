import React from 'react';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';

const CartItem = ({ item, navigate }) => {
  const { updateCartItem, removeFromCart } = useCart();

  const handleQuantityChange = (e) => {
    const quantity = parseInt(e.target.value, 10);
    if (isNaN(quantity) || quantity < 0) {
      console.warn('Invalid quantity input:', e.target.value);
      return;
    }
    if (item?.productId?._id) {
      updateCartItem(item.productId._id, quantity, navigate);
    } else {
      console.error('Invalid productId in item:', item);
    }
  };

  const handleIncrement = () => {
    if (item?.productId?._id) {
      updateCartItem(item.productId._id, item.quantity + 1, navigate);
    } else {
      console.error('Invalid productId for increment:', item);
    }
  };

  const handleDecrement = () => {
    if (item?.productId?._id && item.quantity > 1) {
      updateCartItem(item.productId._id, item.quantity - 1, navigate);
    } else if (item?.productId?._id && item.quantity === 1) {
      removeFromCart(item.productId._id, navigate);
    } else {
      console.error('Invalid productId for decrement:', item);
    }
  };

  const handleRemove = () => {
    if (item?.productId?._id) {
      removeFromCart(item.productId._id, navigate);
    } else {
      console.error('Invalid productId for removal:', item);
    }
  };

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-md mb-4 p-4 border border-gray-200"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between flex-wrap gap-4">
        {/* Product Image */}
        <div className="w-20 h-20 flex-shrink-0">
          <img
            src={item.productId.image}
            alt={item.productId.name}
            className="w-full h-full object-cover rounded-lg"
          />
        </div>

        {/* Product Details */}
        <div className="flex-1 min-w-[200px]">
          <h5 className="text-lg font-semibold text-green-600 mb-1">{item.productId.name}</h5>
          <p className="text-gray-500 text-sm line-clamp-2">{item.productId.description}</p>
        </div>

        {/* Quantity Controls */}
        <div className="flex items-center space-x-2 min-w-[120px]">
          <motion.button
            className="bg-gray-100 text-green-600 w-8 h-8 rounded-full flex items-center justify-center hover:bg-green-100 transition-all duration-200"
            onClick={handleDecrement}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            -
          </motion.button>
          <input
            type="number"
            min="0"
            value={item.quantity}
            onChange={handleQuantityChange}
            className="w-12 text-center border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-800"
          />
          <motion.button
            className="bg-gray-100 text-green-600 w-8 h-8 rounded-full flex items-center justify-center hover:bg-green-100 transition-all duration-200"
            onClick={handleIncrement}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            +
          </motion.button>
        </div>

        {/* Price */}
        <div className="text-right min-w-[80px]">
          <h6 className="text-lg font-semibold text-green-600">₹{item.price * item.quantity}</h6>
        </div>

        {/* Remove Button */}
        <div className="text-right">
          <motion.button
            className="text-red-600 hover:text-red-700 transition-colors duration-200"
            onClick={handleRemove}
            title="Remove"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Trash2 className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default CartItem;