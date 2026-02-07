import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-info">
        <div>
          <h3 className="product-name">{product.name}</h3>
          <p className="product-price">₹{product.price.toLocaleString()}</p>
        </div>
        <button className="add-btn" onClick={() => addToCart(product, 1)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
