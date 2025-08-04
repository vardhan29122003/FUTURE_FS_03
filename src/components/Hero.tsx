import React from 'react';
import { ArrowRight, Leaf, Heart } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="pt-16 bg-gradient-to-br from-red-50 via-white to-yellow-50 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8 text-center lg:text-left">
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-2 text-green-600">
                <Leaf className="h-5 w-5" />
                <span className="text-sm font-medium">Fresh • Sustainable • Delicious</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                A New Era of
                <span className="text-red-600 block">Fast Food</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Experience McDonald's reimagined with fresh, locally-sourced ingredients, 
                sustainable practices, and the same great taste you love.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <button 
                onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                className="group bg-red-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl hover:bg-red-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center text-sm sm:text-base"
              >
                <span className="font-semibold">Order Now</span>
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-red-600 text-red-600 px-6 sm:px-8 py-3 sm:py-4 rounded-xl hover:bg-red-600 hover:text-white transition-all duration-300 text-sm sm:text-base"
              >
                <span className="font-semibold">View Menu</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 sm:pt-8 max-w-sm mx-auto lg:max-w-none">
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-red-600">24/7</div>
                <div className="text-xs sm:text-sm text-gray-600">Service</div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-red-600">40k+</div>
                <div className="text-xs sm:text-sm text-gray-600">Locations</div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-red-600">100%</div>
                <div className="text-xs sm:text-sm text-gray-600">Fresh</div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative mt-8 lg:mt-0">
            <div className="relative z-10">
              <img 
                src="https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Fresh healthy burger"
                className="w-full h-auto rounded-2xl shadow-2xl max-w-md mx-auto lg:max-w-none"
              />
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-2 sm:-top-4 -right-2 sm:-right-4 bg-green-500 text-white p-2 sm:p-4 rounded-xl shadow-lg">
              <Heart className="h-4 w-4 sm:h-6 sm:w-6" />
            </div>
            
            <div className="absolute -bottom-2 sm:-bottom-4 -left-2 sm:-left-4 bg-yellow-400 text-gray-900 p-2 sm:p-4 rounded-xl shadow-lg">
              <Leaf className="h-4 w-4 sm:h-6 sm:w-6" />
            </div>
            
            {/* Background Decoration */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-200 to-yellow-200 rounded-2xl transform rotate-2 sm:rotate-3 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;