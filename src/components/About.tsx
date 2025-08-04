import React from 'react';
import { Leaf, Heart, Users, Globe } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: <Leaf className="h-8 w-8" />,
      title: "Sustainability First",
      description: "We're committed to reducing our environmental impact through sustainable sourcing and eco-friendly packaging."
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Health & Wellness",
      description: "Fresh ingredients, transparent nutrition information, and healthier menu options for conscious consumers."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Community Impact",
      description: "Supporting local farmers, creating jobs, and giving back to the communities we serve worldwide."
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Global Responsibility",
      description: "Leading the industry in responsible business practices and ethical sourcing across all our operations."
    }
  ];

  return (
    <section id="about" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8 text-center lg:text-left">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
                Redefining Fast Food
                <span className="text-red-600 block">For a Better Tomorrow</span>
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed mb-4 sm:mb-6 max-w-2xl mx-auto lg:mx-0">
                Since 1940, McDonald's has been serving communities worldwide. Today, we're pioneering 
                a new chapter focused on sustainability, health, and innovation while maintaining 
                the quality and convenience you expect.
              </p>
              <p className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Our transformation includes partnerships with local farms, reduced carbon footprint 
                initiatives, and menu options that cater to modern dietary preferences.
              </p>
            </div>

            <div className="flex items-center justify-center lg:justify-start space-x-4 sm:space-x-6 lg:space-x-8">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-red-600">75%</div>
                <div className="text-xs sm:text-sm text-gray-600">Sustainable Sourcing</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-red-600">50%</div>
                <div className="text-xs sm:text-sm text-gray-600">Reduced Emissions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-red-600">100+</div>
                <div className="text-xs sm:text-sm text-gray-600">Healthy Options</div>
              </div>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative mt-8 lg:mt-0">
            <img
              src="https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Fresh ingredients and sustainable farming"
              className="w-full h-auto rounded-2xl shadow-2xl max-w-md mx-auto lg:max-w-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-red-600/20 to-transparent rounded-2xl"></div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="mt-12 sm:mt-16 lg:mt-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 sm:p-8 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 text-center sm:text-left"
              >
                <div className="text-red-600 mb-4">{value.icon}</div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;