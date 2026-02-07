let cart = require('../data/cart');
const products = require('../data/products');

// @desc    Get cart items
// @route   GET /api/cart
// @access  Public
const getCart = (req, res) => {
  // Convert cart object to array
  const cartArray = Object.values(cart);
  res.json(cartArray);
};

// @desc    Add item to cart or update quantity
// @route   POST /api/cart
// @access  Public
const addToCart = (req, res) => {
  const { id, quantity } = req.body;
  
  // Find product details
  const product = products.find(p => p.id === Number(id));

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  // If quantity is 0 or less, remove item
  if (quantity <= 0) {
    delete cart[id];
    return res.json(Object.values(cart));
  }

  // Update or add item
  cart[id] = {
    ...product,
    quantity
  };

  res.json(Object.values(cart));
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:id
// @access  Public
const removeFromCart = (req, res) => {
  const { id } = req.params;

  if (cart[id]) {
    delete cart[id];
  }

  res.json(Object.values(cart));
};

module.exports = { getCart, addToCart, removeFromCart };
