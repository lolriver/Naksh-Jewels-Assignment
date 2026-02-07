const express = require('express');
const router = express.Router();
const { getCart, addToCart, removeFromCart } = require('../controllers/cartController');
const { validateCartInput } = require('../middleware/validate');

router.get('/', getCart);
router.post('/', validateCartInput, addToCart);
router.delete('/:id', removeFromCart);

module.exports = router;
