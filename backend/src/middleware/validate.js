// Simple Validation Middleware
const validateCartInput = (req, res, next) => {
  const { id, quantity } = req.body;

  if (!id) {
    res.status(400);
    throw new Error('Product ID is required');
  }

  if (quantity === undefined || quantity === null) {
    res.status(400);
    throw new Error('Quantity is required');
  }
  
  // Ensure quantity is a number
  if (typeof quantity !== 'number') {
     res.status(400);
     throw new Error('Quantity must be a number');
  }

  next();
};

module.exports = { validateCartInput };
