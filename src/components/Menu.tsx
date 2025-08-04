import React, { useState } from 'react';
import { Search, Filter, Star, Leaf, Plus } from 'lucide-react';
import ProductModal from './ProductModal';

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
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
}

interface MenuProps {
  onAddToCart: (product: Product, quantity: number, customizations: string[]) => void;
}

const Menu: React.FC<MenuProps> = ({ onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = [
    { id: 'all', name: 'All Items', count: 24 },
    { id: 'burgers', name: 'Burgers', count: 8 },
    { id: 'chicken', name: 'Chicken', count: 6 },
    { id: 'salads', name: 'Salads', count: 4 },
    { id: 'breakfast', name: 'Breakfast', count: 6 }
  ];

  const products: Product[] = [
    {
      id: 1,
      name: "Signature Craft Burger",
      description: "Premium beef patty with artisan cheese, fresh lettuce, tomato, and our signature sauce on a brioche bun",
      price: "$12.99",
      image: "https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "burgers",
      isHealthy: false,
      calories: 650,
      rating: 4.8,
      ingredients: ["Premium Beef", "Artisan Cheese", "Fresh Lettuce", "Tomato", "Brioche Bun"],
      nutritionFacts: {
        protein: "32g",
        carbs: "45g",
        fat: "28g",
        sodium: "1200mg"
      }
    },
    {
      id: 2,
      name: "Plant-Based Deluxe",
      description: "100% plant-based patty with vegan cheese, organic greens, and avocado on a whole grain bun",
      price: "$11.49",
      image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "burgers",
      isHealthy: true,
      calories: 480,
      rating: 4.6,
      ingredients: ["Plant-Based Patty", "Vegan Cheese", "Organic Greens", "Avocado", "Whole Grain Bun"],
      nutritionFacts: {
        protein: "22g",
        carbs: "52g",
        fat: "18g",
        sodium: "890mg"
      }
    },
    {
      id: 3,
      name: "Crispy Chicken Supreme",
      description: "Hand-breaded chicken breast with spicy mayo, pickles, and coleslaw on a toasted bun",
      price: "$10.99",
      image: "https://images.pexels.com/photos/2233348/pexels-photo-2233348.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "chicken",
      isHealthy: false,
      calories: 580,
      rating: 4.7,
      ingredients: ["Chicken Breast", "Spicy Mayo", "Pickles", "Coleslaw", "Toasted Bun"],
      nutritionFacts: {
        protein: "28g",
        carbs: "42g",
        fat: "24g",
        sodium: "1050mg"
      }
    },
    {
      id: 4,
      name: "Mediterranean Salad Bowl",
      description: "Fresh mixed greens with grilled chicken, feta cheese, olives, and balsamic vinaigrette",
      price: "$9.99",
      image: "https://images.pexels.com/photos/1059905/pexels-photo-1059905.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "salads",
      isHealthy: true,
      calories: 320,
      rating: 4.5,
      ingredients: ["Mixed Greens", "Grilled Chicken", "Feta Cheese", "Olives", "Balsamic Vinaigrette"],
      nutritionFacts: {
        protein: "25g",
        carbs: "18g",
        fat: "16g",
        sodium: "680mg"
      }
    },
    {
      id: 5,
      name: "Breakfast Power Bowl",
      description: "Scrambled eggs with quinoa, avocado, spinach, and sriracha hollandaise",
      price: "$8.99",
      image: "https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "breakfast",
      isHealthy: true,
      calories: 420,
      rating: 4.4,
      ingredients: ["Scrambled Eggs", "Quinoa", "Avocado", "Spinach", "Sriracha Hollandaise"],
      nutritionFacts: {
        protein: "18g",
        carbs: "28g",
        fat: "22g",
        sodium: "750mg"
      }
    },
    {
      id: 6,
      name: "Classic Big Mac",
      description: "Two all-beef patties, special sauce, lettuce, cheese, pickles, onions on a sesame seed bun",
      price: "$7.99",
      image: "https://images.pexels.com/photos/552056/pexels-photo-552056.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "burgers",
      isHealthy: false,
      calories: 540,
      rating: 4.9,
      ingredients: ["Beef Patties", "Special Sauce", "Lettuce", "Cheese", "Pickles", "Onions", "Sesame Bun"],
      nutritionFacts: {
        protein: "25g",
        carbs: "46g",
        fat: "28g",
        sodium: "1040mg"
      }
    },
    {
      id: 7,
      name: "Grilled Chicken Wrap",
      description: "Grilled chicken with fresh vegetables and tzatziki sauce in a whole wheat tortilla",
      price: "$8.49",
      image: "https://images.pexels.com/photos/1640770/pexels-photo-1640770.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "chicken",
      isHealthy: true,
      calories: 380,
      rating: 4.3,
      ingredients: ["Grilled Chicken", "Fresh Vegetables", "Tzatziki Sauce", "Whole Wheat Tortilla"],
      nutritionFacts: {
        protein: "24g",
        carbs: "35g",
        fat: "12g",
        sodium: "820mg"
      }
    },
    {
      id: 8,
      name: "Artisan Pancakes",
      description: "Fluffy buttermilk pancakes with fresh berries and maple syrup",
      price: "$6.99",
      image: "https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "breakfast",
      isHealthy: false,
      calories: 520,
      rating: 4.6,
      ingredients: ["Buttermilk Pancakes", "Fresh Berries", "Maple Syrup"],
      nutritionFacts: {
        protein: "12g",
        carbs: "68g",
        fat: "18g",
        sodium: "650mg"
      }
    }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const openProductModal = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeProductModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const quickAddToCart = (product: Product) => {
    onAddToCart(product, 1, []);
  };

  return (
    <section id="menu" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our Fresh Menu
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our reimagined menu featuring fresh, sustainable ingredients and 
            innovative flavors that don't compromise on taste.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 sm:mb-12">
          <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 items-stretch lg:items-center justify-between">
            {/* Search Bar */}
            <div className="relative w-full lg:flex-1 lg:max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search menu items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
              <div className="flex items-center space-x-2 mb-2 sm:mb-0">
                <Filter className="h-5 w-5 text-gray-500" />
                <span className="text-sm text-gray-600 sm:hidden">Categories:</span>
              </div>
              <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                      selectedCategory === category.id
                        ? 'bg-red-600 text-white shadow-lg'
                        : 'bg-white text-gray-700 hover:bg-red-50 hover:text-red-600'
                    }`}
                  >
                    <span className="sm:hidden">{category.name}</span>
                    <span className="hidden sm:inline">{category.name} ({category.count})</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group"
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-40 sm:h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {product.isHealthy && (
                  <div className="absolute top-3 left-3 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                    <Leaf className="h-3 w-3 mr-1" />
                    Healthy
                  </div>
                )}

                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium flex items-center">
                  <Star className="h-3 w-3 text-yellow-400 mr-1" />
                  {product.rating}
                </div>

                {/* Quick Add Button */}
                <button
                  onClick={() => quickAddToCart(product)}
                  className="absolute bottom-3 right-3 bg-red-600 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-700 transform translate-y-2 group-hover:translate-y-0"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <div className="p-4 sm:p-6">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 line-clamp-1">{product.name}</h3>
                <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">{product.description}</p>
                
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <span className="text-lg sm:text-2xl font-bold text-red-600">{product.price}</span>
                  <span className="text-xs sm:text-sm text-gray-500">{product.calories} cal</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    onClick={() => openProductModal(product)}
                    className="flex-1 border border-red-600 text-red-600 py-2 rounded-lg hover:bg-red-50 transition-colors text-xs sm:text-sm font-medium"
                  >
                    Customize
                  </button>
                  <button
                    onClick={() => quickAddToCart(product)}
                    className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors text-xs sm:text-sm font-medium"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No items found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* Product Modal */}
      <ProductModal
        isOpen={isModalOpen}
        onClose={closeProductModal}
        product={selectedProduct}
        onAddToCart={onAddToCart}
      />
    </section>
  );
};

export default Menu;