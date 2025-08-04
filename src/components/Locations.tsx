import React from 'react';
import { MapPin, Clock, Phone, Navigation } from 'lucide-react';

const Locations: React.FC = () => {
  const locations = [
    {
      id: 1,
      name: "Downtown Plaza",
      address: "123 Main Street, Downtown",
      phone: "(555) 123-4567",
      hours: "24/7",
      image: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      id: 2,
      name: "Riverside Mall",
      address: "456 Shopping Center Blvd",
      phone: "(555) 987-6543",
      hours: "6 AM - 11 PM",
      image: "https://images.pexels.com/photos/1267697/pexels-photo-1267697.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      id: 3,
      name: "University District",
      address: "789 College Avenue",
      phone: "(555) 456-7890",
      hours: "24/7",
      image: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=400"
    }
  ];

  return (
    <section id="locations" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-red-50 to-yellow-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-4">
            Find Us Near You
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
            Visit one of our newly renovated locations featuring fresh designs, 
            sustainable practices, and the same great service you love.
          </p>
        </div>

        {/* Location Finder */}
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 mb-8 sm:mb-12">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Enter your address or zip code"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base"
              />
            </div>
            <button className="bg-red-600 text-white px-6 sm:px-8 py-3 rounded-xl hover:bg-red-700 transition-colors flex items-center justify-center text-sm sm:text-base whitespace-nowrap">
              <Navigation className="h-5 w-5 mr-2" />
              Find Locations
            </button>
          </div>
        </div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {locations.map((location) => (
            <div
              key={location.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
            >
              <img
                src={location.image}
                alt={location.name}
                className="w-full h-40 sm:h-48 object-cover"
              />
              
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">{location.name}</h3>
                
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 text-sm sm:text-base">{location.address}</span>
                  </div>
                  
                  <div className="flex items-center">
                    <Phone className="h-5 w-5 text-red-600 mr-3 flex-shrink-0" />
                    <span className="text-gray-600 text-sm sm:text-base">{location.phone}</span>
                  </div>
                  
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 text-red-600 mr-3 flex-shrink-0" />
                    <span className="text-gray-600 text-sm sm:text-base">{location.hours}</span>
                  </div>
                </div>
                
                <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <button className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors text-sm sm:text-base">
                    Order Now
                  </button>
                  <button className="flex-1 border border-red-600 text-red-600 py-2 rounded-lg hover:bg-red-50 transition-colors text-sm sm:text-base">
                    Directions
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Map Placeholder */}
        <div className="mt-12 sm:mt-16 bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="h-64 sm:h-80 lg:h-96 bg-gradient-to-br from-red-100 to-yellow-100 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-12 sm:h-16 w-12 sm:w-16 text-red-600 mx-auto mb-4" />
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Interactive Map</h3>
              <p className="text-gray-600 text-sm sm:text-base">Map integration would be implemented here</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Locations;