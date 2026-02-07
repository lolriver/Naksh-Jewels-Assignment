// In-memory cart storage
// Structure: { productId: { ...product, quantity: number } }
// We use an object map for easier updates, but API will return an array
let cart = {};

module.exports = cart;
