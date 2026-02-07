import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Navbar = ({ setPage }) => {
  const { cart } = useContext(CartContext);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => setPage('products')}>
        Naksh Jewels
      </div>
      <div className="nav-links">
        <button className="nav-btn" onClick={() => setPage('products')}>
          Collection
        </button>
        <button className="nav-btn" onClick={() => setPage('cart')}>
          Cart 
          {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
