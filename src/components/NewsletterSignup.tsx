import React, { useState } from 'react';
import { Mail, Check, Gift } from 'lucide-react';

const NewsletterSignup: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubscribed(true);
    setIsLoading(false);
    setEmail('');
  };

  if (isSubscribed) {
    return (
      <section className="py-12 sm:py-16 bg-gradient-to-r from-green-600 to-green-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8">
            <Check className="h-12 sm:h-16 w-12 sm:w-16 text-white mx-auto mb-4" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Welcome to the Family!</h2>
            <p className="text-green-100 text-base sm:text-lg">
              You're now subscribed to our newsletter. Check your email for a special welcome offer!
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-16 bg-gradient-to-r from-red-600 to-red-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8">
          <Gift className="h-10 sm:h-12 w-10 sm:w-12 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Get Exclusive Offers & Updates
          </h2>
          <p className="text-red-100 text-base sm:text-lg mb-6 sm:mb-8">
            Be the first to know about new menu items, special promotions, and sustainability initiatives.
            Plus, get 20% off your first online order!
          </p>

          <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <div className="flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full px-4 py-3 rounded-xl border-0 focus:ring-2 focus:ring-yellow-400 text-gray-900 text-sm sm:text-base"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="bg-yellow-400 text-gray-900 px-6 sm:px-8 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-sm sm:text-base whitespace-nowrap"
              >
                {isLoading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-gray-900 border-t-transparent" />
                ) : (
                  <>
                    <Mail className="h-5 w-5 mr-2" />
                    Subscribe
                  </>
                )}
              </button>
            </div>
          </form>

          <p className="text-red-200 text-xs sm:text-sm mt-3 sm:mt-4">
            No spam, unsubscribe anytime. See our privacy policy.
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSignup;