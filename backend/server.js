const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Authentication middleware
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Unauthorized' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId; // Set req.userId as string (matches routes expectation)
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Mount modular routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products')); // Public, no auth
app.use('/api/cart', authenticate, require('./routes/cart'));
app.use('/api/orders', authenticate, require('./routes/orders'));
app.use('/api/payment', authenticate, require('./routes/payment'));
app.use('/api/delivery', authenticate, require('./routes/delivery')); // Assuming protected for users

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));