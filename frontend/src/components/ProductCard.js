import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';

const ProductCard = ({ product, addToCart }) => {
  const [quantity, setQuantity] = React.useState(1);

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <motion.div
      className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:shadow-xl hover:-translate-y-1"
      whileHover={{ scale: 1.03 }}
    >
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 truncate">{product.name}</h3>
        <p className="text-sm text-gray-500">{product.description}</p>
        <p className="text-lg font-bold text-green-500 mt-2">₹{product.price}</p>
        <div className="flex items-center mt-2">
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-16 py-1 px-2 border border-gray-300 rounded-md text-center"
          />
          <button
            onClick={handleAddToCart}
            className="ml-2 bg-green-500 text-white px-4 py-1 rounded-full flex items-center space-x-1 hover:bg-green-600 transition"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>
        {product.quantity < 10 && (
          <p className="text-red-500 text-sm mt-2">Only {product.quantity} left!</p>
        )}
      </div>
    </motion.div>
  );
};

export default ProductCard;