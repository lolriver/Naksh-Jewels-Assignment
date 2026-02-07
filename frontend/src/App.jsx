import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ProductListing from './pages/ProductListing';
import CartPage from './pages/CartPage';
import { CartProvider } from './context/CartContext';
import './styles/global.css';

function App() {
  const [page, setPage] = useState('products');

  return (
    <CartProvider>
      <div className="app">
        <Navbar setPage={setPage} />
        <main>
          {page === 'products' ? <ProductListing /> : <CartPage />}
        </main>
      </div>
    </CartProvider>
  );
}

export default App;
