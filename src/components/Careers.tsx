import React from 'react';
import { Users, TrendingUp, Award, Clock } from 'lucide-react';

const Careers: React.FC = () => {
  const benefits = [
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Career Growth",
      description: "Opportunities for advancement and professional development"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Great Team",
      description: "Work with passionate people who care about making a difference"
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Competitive Benefits",
      description: "Health insurance, retirement plans, and employee discounts"
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Flexible Schedule",
      description: "Work-life balance with flexible scheduling options"
    }
  ];

  const positions = [
    {
      title: "Restaurant Manager",
      location: "Multiple Locations",
      type: "Full-time",
      description: "Lead a team and ensure exceptional customer service while managing daily operations."
    },
    {
      title: "Crew Member",
      location: "All Locations",
      type: "Part-time/Full-time",
      description: "Join our team and be part of delivering great food and service to our customers."
    },
    {
      title: "Shift Supervisor",
      location: "Downtown Plaza",
      type: "Full-time",
      description: "Supervise daily operations and mentor team members during your shift."
    }
  ];

  return (
    <section id="careers" className="py-12 sm:py-16 lg:py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4">
            Join Our Team
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto">
            Be part of the McDonald's transformation. Help us build a more sustainable, 
            healthier future while growing your career with endless opportunities.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-gray-800 p-4 sm:p-6 rounded-2xl hover:bg-gray-700 transition-all duration-300 transform hover:-translate-y-2 text-center sm:text-left"
            >
              <div className="text-red-400 mb-4">{benefit.icon}</div>
              <h3 className="text-base sm:text-lg font-bold mb-2">{benefit.title}</h3>
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Open Positions */}
        <div className="bg-gray-800 rounded-2xl p-6 sm:p-8">
          <h3 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8 text-center">Open Positions</h3>
          
          <div className="space-y-4 sm:space-y-6">
            {positions.map((position, index) => (
              <div
                key={index}
                className="bg-gray-700 p-4 sm:p-6 rounded-xl hover:bg-gray-600 transition-colors"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex-1">
                    <h4 className="text-lg sm:text-xl font-bold text-white mb-2">{position.title}</h4>
                    <p className="text-gray-300 mb-2 text-sm sm:text-base">{position.description}</p>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-xs sm:text-sm text-gray-400 gap-1 sm:gap-0">
                      <span>{position.location}</span>
                      <span className="hidden sm:inline">•</span>
                      <span>{position.type}</span>
                    </div>
                  </div>
                  
                  <button className="bg-red-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg hover:bg-red-700 transition-colors whitespace-nowrap text-sm sm:text-base self-start lg:self-center">
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-6 sm:mt-8">
            <button className="border border-red-600 text-red-400 px-6 sm:px-8 py-2 sm:py-3 rounded-xl hover:bg-red-600 hover:text-white transition-all duration-300 text-sm sm:text-base">
              View All Positions
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Careers;