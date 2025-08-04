import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: <Facebook className="h-5 w-5" />, href: "#", label: "Facebook" },
    { icon: <Twitter className="h-5 w-5" />, href: "#", label: "Twitter" },
    { icon: <Instagram className="h-5 w-5" />, href: "#", label: "Instagram" },
    { icon: <Youtube className="h-5 w-5" />, href: "#", label: "YouTube" }
  ];

  const quickLinks = [
    { name: "Menu", href: "#menu" },
    { name: "Nutrition", href: "#" },
    { name: "Gift Cards", href: "#" },
    { name: "Mobile App", href: "#" }
  ];

  const companyLinks = [
    { name: "About Us", href: "#about" },
    { name: "Careers", href: "#careers" },
    { name: "Franchise", href: "#" },
    { name: "Investors", href: "#" }
  ];

  const supportLinks = [
    { name: "Customer Service", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Accessibility", href: "#" }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Brand Section */}
          <div className="space-y-4 sm:space-y-6 text-center sm:text-left">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-red-400 mb-3 sm:mb-4">McDonald's</h3>
              <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                Serving fresh, sustainable food with the same great taste you love. 
                Building a better tomorrow, one meal at a time.
              </p>
            </div>
            
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-center justify-center sm:justify-start text-gray-300 text-sm sm:text-base">
                <Phone className="h-4 w-4 mr-3 text-red-400" />
                <span>1-800-MCDONALDS</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start text-gray-300 text-sm sm:text-base">
                <Mail className="h-4 w-4 mr-3 text-red-400" />
                <span>support@mcdonalds.com</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start text-gray-300 text-sm sm:text-base">
                <MapPin className="h-4 w-4 mr-3 text-red-400" />
                <span>Find a location near you</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center sm:text-left">
            <h4 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Quick Links</h4>
            <ul className="space-y-2 sm:space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-300 hover:text-red-400 transition-colors text-sm sm:text-base"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="text-center sm:text-left">
            <h4 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Company</h4>
            <ul className="space-y-2 sm:space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-300 hover:text-red-400 transition-colors text-sm sm:text-base"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="text-center sm:text-left">
            <h4 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Support</h4>
            <ul className="space-y-2 sm:space-y-3">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-300 hover:text-red-400 transition-colors text-sm sm:text-base"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Media & Newsletter */}
        <div className="border-t border-gray-800 mt-8 sm:mt-12 pt-6 sm:pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 sm:space-y-6 lg:space-y-0">
            {/* Social Links */}
            <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-6">
              <span className="text-gray-300 text-sm sm:text-base">Follow us:</span>
              <div className="flex items-center space-x-4 sm:space-x-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="text-gray-300 hover:text-red-400 transition-colors"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4 w-full lg:w-auto">
              <span className="text-gray-300 text-sm sm:text-base whitespace-nowrap">Stay updated:</span>
              <div className="flex w-full sm:w-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-3 sm:px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-white text-sm sm:text-base flex-1 sm:w-48"
                />
                <button className="bg-red-600 text-white px-3 sm:px-4 py-2 rounded-r-lg hover:bg-red-700 transition-colors text-sm sm:text-base whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center">
          <p className="text-gray-400 text-xs sm:text-sm">
            © 2025 McDonald's Corporation. All rights reserved. Redesigned for modern sustainability.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;