import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await fetch(`${API_URL}/cart`);
        if (!response.ok) throw new Error('Failed to fetch cart');
        const data = await response.json();
        setCart(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchCart();
  }, [API_URL]);

  const addToCart = async (product, quantity = 1) => {
    setLoading(true);
    try {
      // Optimistic update
      // We'll rely on backend response to correct state, but could update local state here too
      
      const response = await fetch(`${API_URL}/cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id: product.id, quantity }),
      });

      if (!response.ok) throw new Error('Failed to update cart');
      
      const updatedCart = await response.json();
      setCart(updatedCart);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (id) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/cart/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Failed to remove item');

      const updatedCart = await response.json();
      setCart(updatedCart);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (id, quantity) => {
    if (quantity < 0) return;
    await addToCart({ id }, quantity);
  };

  return (
    <CartContext.Provider value={{ cart, loading, error, addToCart, removeFromCart, updateQuantity }}>
      {children}
    </CartContext.Provider>
  );
};
