import React, { useState } from 'react';
import { Menu, X, MapPin, Clock, ShoppingBag } from 'lucide-react';

interface HeaderProps {
  cartItemCount: number;
  onCartOpen: () => void;
}

const Header: React.FC<HeaderProps> = ({ cartItemCount, onCartOpen }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <span className="text-2xl font-bold text-red-600">McDonald's</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <div className="ml-6 lg:ml-10 flex items-baseline space-x-4 lg:space-x-8">
              <a href="#menu" className="text-gray-700 hover:text-red-600 px-3 py-2 text-sm font-medium transition-colors">
                Menu
              </a>
              <a href="#about" className="text-gray-700 hover:text-red-600 px-3 py-2 text-sm font-medium transition-colors">
                Our Story
              </a>
              <a href="#locations" className="text-gray-700 hover:text-red-600 px-3 py-2 text-sm font-medium transition-colors">
                Locations
              </a>
              <a href="#careers" className="text-gray-700 hover:text-red-600 px-3 py-2 text-sm font-medium transition-colors">
                Careers
              </a>
            </div>
          </nav>

          {/* Right Side */}
          <div className="hidden md:flex items-center space-x-2 lg:space-x-4">
            <div className="hidden lg:flex items-center text-sm text-gray-600">
              <MapPin className="h-4 w-4 mr-1" />
              <span>Find a Store</span>
            </div>
            <div className="hidden lg:flex items-center text-sm text-gray-600">
              <Clock className="h-4 w-4 mr-1" />
              <span>Open 24/7</span>
            </div>
            
            <button 
              onClick={onCartOpen}
              className="relative p-2 text-gray-700 hover:text-red-600 transition-colors"
            >
              <ShoppingBag className="h-6 w-6" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>
            
            <button className="bg-red-600 text-white px-3 lg:px-4 py-2 rounded-lg hover:bg-red-700 transition-colors text-sm lg:text-base">
              Order Now
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-red-600 transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
            <a href="#menu" className="text-gray-700 hover:text-red-600 block px-3 py-2 text-base font-medium">
              Menu
            </a>
            <a href="#about" className="text-gray-700 hover:text-red-600 block px-3 py-2 text-base font-medium">
              Our Story
            </a>
            <a href="#locations" className="text-gray-700 hover:text-red-600 block px-3 py-2 text-base font-medium">
              Locations
            </a>
            <a href="#careers" className="text-gray-700 hover:text-red-600 block px-3 py-2 text-base font-medium">
              Careers
            </a>
            <div className="px-3 py-2">
              <button 
                onClick={onCartOpen}
                className="flex items-center text-gray-700 hover:text-red-600 w-full"
              >
                <ShoppingBag className="h-5 w-5 mr-2" />
                Cart ({cartItemCount})
              </button>
            </div>
            <div className="px-3 py-2">
              <button className="w-full bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                Order Now
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;