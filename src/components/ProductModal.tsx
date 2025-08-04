import React, { useState } from 'react';
import { X, Plus, Minus, Star, Leaf, Clock } from 'lucide-react';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    id: number;
    name: string;
    description: string;
    price: string;
    image: string;
    isHealthy: boolean;
    calories: number;
    rating: number;
    ingredients?: string[];
    nutritionFacts?: {
      protein: string;
      carbs: string;
      fat: string;
      sodium: string;
    };
  } | null;
  onAddToCart: (product: any, quantity: number, customizations: string[]) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ isOpen, onClose, product, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedCustomizations, setSelectedCustomizations] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState('details');

  const customizationOptions = [
    'Extra Cheese',
    'No Pickles',
    'Extra Sauce',
    'No Onions',
    'Add Bacon',
    'Gluten-Free Bun'
  ];

  if (!isOpen || !product) return null;

  const handleAddToCart = () => {
    onAddToCart(product, quantity, selectedCustomizations);
    onClose();
    setQuantity(1);
    setSelectedCustomizations([]);
  };

  const toggleCustomization = (option: string) => {
    setSelectedCustomizations(prev =>
      prev.includes(option)
        ? prev.filter(item => item !== option)
        : [...prev, option]
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl max-w-sm sm:max-w-lg lg:max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="relative">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 sm:h-56 lg:h-64 object-cover"
            />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            
            {product.isHealthy && (
              <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                <Leaf className="h-3 w-3 mr-1" />
                Healthy Choice
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-4 sm:p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{product.name}</h2>
                  <div className="flex items-center space-x-3 sm:space-x-4 text-xs sm:text-sm text-gray-600">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 mr-1" />
                      <span>{product.rating}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      <span>{product.calories} cal</span>
                    </div>
                  </div>
                </div>
                <span className="text-xl sm:text-2xl font-bold text-red-600">{product.price}</span>
              </div>

              <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed">{product.description}</p>

              {/* Tabs */}
              <div className="border-b mb-4 sm:mb-6">
                <div className="flex space-x-4 sm:space-x-8 overflow-x-auto">
                  {['details', 'nutrition', 'customize'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`pb-2 px-1 border-b-2 font-medium capitalize transition-colors text-sm sm:text-base whitespace-nowrap ${
                        activeTab === tab
                          ? 'border-red-600 text-red-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tab Content */}
              <div className="mb-4 sm:mb-6">
                {activeTab === 'details' && (
                  <div>
                    <h3 className="font-semibold mb-3 text-sm sm:text-base">Ingredients</h3>
                    <div className="flex flex-wrap gap-2">
                      {(product.ingredients || ['Beef Patty', 'Lettuce', 'Tomato', 'Cheese', 'Bun']).map((ingredient, index) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-700 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm"
                        >
                          {ingredient}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'nutrition' && (
                  <div>
                    <h3 className="font-semibold mb-3 text-sm sm:text-base">Nutrition Facts</h3>
                    <div className="grid grid-cols-2 gap-2 sm:gap-4">
                      <div className="bg-gray-50 p-2 sm:p-3 rounded-lg">
                        <div className="text-xs sm:text-sm text-gray-600">Protein</div>
                        <div className="font-semibold text-sm sm:text-base">{product.nutritionFacts?.protein || '25g'}</div>
                      </div>
                      <div className="bg-gray-50 p-2 sm:p-3 rounded-lg">
                        <div className="text-xs sm:text-sm text-gray-600">Carbs</div>
                        <div className="font-semibold text-sm sm:text-base">{product.nutritionFacts?.carbs || '35g'}</div>
                      </div>
                      <div className="bg-gray-50 p-2 sm:p-3 rounded-lg">
                        <div className="text-xs sm:text-sm text-gray-600">Fat</div>
                        <div className="font-semibold text-sm sm:text-base">{product.nutritionFacts?.fat || '18g'}</div>
                      </div>
                      <div className="bg-gray-50 p-2 sm:p-3 rounded-lg">
                        <div className="text-xs sm:text-sm text-gray-600">Sodium</div>
                        <div className="font-semibold text-sm sm:text-base">{product.nutritionFacts?.sodium || '890mg'}</div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'customize' && (
                  <div>
                    <h3 className="font-semibold mb-3 text-sm sm:text-base">Customizations</h3>
                    <div className="space-y-2">
                      {customizationOptions.map((option) => (
                        <label
                          key={option}
                          className="flex items-center p-2 sm:p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={selectedCustomizations.includes(option)}
                            onChange={() => toggleCustomization(option)}
                            className="mr-3 text-red-600 focus:ring-red-500"
                          />
                          <span className="text-sm sm:text-base">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Quantity and Add to Cart */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <div className="flex items-center justify-center sm:justify-start space-x-3 sm:space-x-4">
                  <span className="font-medium text-sm sm:text-base">Quantity:</span>
                  <div className="flex items-center space-x-1 sm:space-x-2">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      <Minus className="h-3 w-3 sm:h-4 sm:w-4" />
                    </button>
                    <span className="w-6 sm:w-8 text-center font-semibold text-sm sm:text-base">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      <Plus className="h-3 w-3 sm:h-4 sm:w-4" />
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="bg-red-600 text-white px-6 sm:px-8 py-3 rounded-xl font-semibold hover:bg-red-700 transition-colors text-sm sm:text-base"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;