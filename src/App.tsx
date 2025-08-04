import React from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Locations from './components/Locations';
import Careers from './components/Careers';
import NewsletterSignup from './components/NewsletterSignup';
import Footer from './components/Footer';
import Cart from './components/Cart';
import ScrollToTop from './components/ScrollToTop';
import { useCart } from './hooks/useCart';

function App() {
  const {
    items,
    isOpen,
    setIsOpen,
    addItem,
    updateQuantity,
    removeItem,
    getTotalItems
  } = useCart();

  return (
    <ErrorBoundary>
    <div className="min-h-screen bg-white">
      <Header 
        cartItemCount={getTotalItems()} 
        onCartOpen={() => setIsOpen(true)} 
      />
      <main>
        <Hero />
        <Menu onAddToCart={addItem} />
        <About />
        <Testimonials />
        <Locations />
        <Careers />
        <NewsletterSignup />
      </main>
      <Footer />
      
      <Cart
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={items}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
      />
      
      <ScrollToTop />
    </div>
    </ErrorBoundary>
  );
}

export default App;