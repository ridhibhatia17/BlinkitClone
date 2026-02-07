import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { cartAPI } from '../services/api';
import { toast } from 'react-toastify';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_CART':
      return { 
        ...state, 
        items: action.payload.items || [], 
        totalAmount: action.payload.totalAmount || 0,
        loading: false 
      };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'CLEAR_CART':
      return { ...state, items: [], totalAmount: 0 };
    case 'SET_CART_OPEN':
      return { ...state, isCartOpen: action.payload };
    case 'LOGOUT':
      return { ...state, user: null, items: [], totalAmount: 0, isCartOpen: false };
    default:
      return state;
  }
};

const initialState = {
  user: null,
  items: [],
  totalAmount: 0,
  loading: false,
  error: null,
  isCartOpen: false,
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));
    if (token && user) {
      dispatch({ type: 'SET_USER', payload: user });
      loadCart();
    }
  }, []);

  const loadCart = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const response = await cartAPI.get();
      console.log('Cart loaded:', response.data);
      dispatch({ type: 'SET_CART', payload: response.data });
    } catch (error) {
      console.error('Error loading cart:', error.response?.data || error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load cart' });
      toast.error('Failed to load cart. Please login again.');
    }
  };

  const addToCart = async (product, quantity = 1, navigate) => {
    if (!state.user) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }
    try {
      console.log('Adding to cart:', { productId: product._id, quantity });
      const response = await cartAPI.addItem({
        productId: product._id,
        quantity,
      });
      console.log('Add to cart response:', response.data);
      dispatch({ type: 'SET_CART', payload: response.data });
      dispatch({ type: 'SET_CART_OPEN', payload: true });
      toast.success(`${product.name} added to cart!`);
    } catch (error) {
      console.error('Error adding to cart:', error.response?.data || error);
      toast.error(error.response?.data?.message || 'Failed to add item to cart');
      if (error.response?.status === 401) {
        toast.error('Session expired. Please login again.');
        navigate('/login');
      }
    }
  };

  const updateCartItem = async (productId, quantity, navigate) => {
    if (!state.user) {
      toast.error('Please login to update cart');
      navigate('/login');
      return;
    }
    if (!productId || isNaN(quantity) || quantity < 0) {
      console.error('Invalid update parameters:', { productId, quantity });
      toast.error('Invalid product or quantity');
      return;
    }
    try {
      console.log('Sending update to cart:', { productId, quantity });
      const response = await cartAPI.updateItem({
        productId,
        quantity,
      });
      console.log('Update response:', response.data);
      dispatch({ type: 'SET_CART', payload: response.data });
      toast.success('Cart updated successfully');
    } catch (error) {
      console.error('Error updating cart item:', error.response?.data || error);
      toast.error(error.response?.data?.message || 'Failed to update cart item');
      if (error.response?.status === 401) {
        toast.error('Session expired. Please login again.');
        navigate('/login');
      }
    }
  };

  const removeFromCart = async (productId, navigate) => {
    if (!state.user) {
      toast.error('Please login to remove items from cart');
      navigate('/login');
      return;
    }
    if (!productId) {
      console.error('Invalid productId for removal:', productId);
      toast.error('Invalid product');
      return;
    }
    try {
      console.log('Removing from cart:', { productId });
      const response = await cartAPI.removeItem({
        productId,
      });
      console.log('Remove response:', response.data);
      dispatch({ type: 'SET_CART', payload: response.data });
      toast.success('Item removed from cart');
    } catch (error) {
      console.error('Error removing from cart:', error.response?.data || error);
      toast.error(error.response?.data?.message || 'Failed to remove item from cart');
      if (error.response?.status === 401) {
        toast.error('Session expired. Please login again.');
        navigate('/login');
      }
    }
  };

  const clearCart = async (navigate) => {
    if (!state.user) {
      toast.error('Please login to clear cart');
      navigate('/login');
      return;
    }
    try {
      console.log('Clearing cart');
      await cartAPI.clear();
      dispatch({ type: 'CLEAR_CART' });
      dispatch({ type: 'SET_CART_OPEN', payload: false });
      toast.success('Cart cleared successfully');
    } catch (error) {
      console.error('Error clearing cart:', error.response?.data || error);
      toast.error(error.response?.data?.message || 'Failed to clear cart');
      if (error.response?.status === 401) {
        toast.error('Session expired. Please login again.');
        navigate('/login');
      }
    }
  };

  const setCartOpen = (isOpen) => {
    dispatch({ type: 'SET_CART_OPEN', payload: isOpen });
  };

  const login = (user, token) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    dispatch({ type: 'SET_USER', payload: user });
    loadCart();
  };

  const logout = (navigate) => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    dispatch({ type: 'LOGOUT' });
    navigate('/login');
  };

  const getCartItemCount = () => {
    return state.items.reduce((total, item) => total + item.quantity, 0);
  };

  const value = {
    ...state,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    login,
    logout,
    getCartItemCount,
    setCartOpen,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};