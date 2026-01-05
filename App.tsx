
import React, { useState, useCallback } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import AccountDrawer from './components/AccountDrawer';
import ChatButton from './components/ChatButton';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import { CartItem, Product } from './types';
import { Language } from './translations';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [language, setLanguage] = useState<Language>('en');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const addToCart = useCallback((product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsAccountOpen(false);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-white text-black selection:bg-black selection:text-white">
        <Navbar 
          cartCount={cartCount} 
          onCartClick={() => setIsCartOpen(true)} 
          onAccountClick={() => setIsAccountOpen(true)}
          language={language}
          onLanguageChange={setLanguage}
        />
        
        <CartDrawer 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          cart={cart}
          onRemove={removeFromCart}
          language={language}
        />

        <AccountDrawer 
          isOpen={isAccountOpen} 
          onClose={() => setIsAccountOpen(false)} 
          language={language}
          isLoggedIn={isLoggedIn}
          onLogout={handleLogout}
        />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home onAddToCart={addToCart} language={language} isLoggedIn={isLoggedIn} />} />
            <Route path="/products" element={<Products onAddToCart={addToCart} language={language} isLoggedIn={isLoggedIn} />} />
            <Route path="/product/:id" element={<ProductDetail onAddToCart={addToCart} language={language} isLoggedIn={isLoggedIn} />} />
            <Route path="/checkout" element={<Checkout cart={cart} onClearCart={clearCart} language={language} isLoggedIn={isLoggedIn} />} />
            <Route path="/login" element={<Login language={language} onLoginSuccess={handleLogin} />} />
          </Routes>
        </main>

        <ChatButton language={language} />

        <Footer language={language} />
      </div>
    </Router>
  );
};

export default App;
