import React from 'react';
import { motion } from 'framer-motion';
import { Plane, Train, Bus, Building, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 dark:bg-black text-white pt-16 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-2 mb-6">
              <div className="p-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl">
                <Plane className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold">TravelHub</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              India's leading travel booking platform. Book flights, trains, buses, and hotels with ease. 
              Your journey starts here.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: Facebook, color: 'hover:text-blue-500' },
                { icon: Twitter, color: 'hover:text-blue-400' },
                { icon: Instagram, color: 'hover:text-pink-500' },
                { icon: Youtube, color: 'hover:text-red-500' }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.2, y: -2 }}
                  className={`p-2 bg-gray-800 rounded-lg ${social.color} transition-all duration-300 hover:bg-gray-700`}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold mb-6 text-orange-400">Quick Links</h3>
            <ul className="space-y-3">
              {[
                'About Us', 'Contact Us', 'Privacy Policy', 'Terms & Conditions', 
                'Refund Policy', 'FAQ', 'Blog', 'Careers'
              ].map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-gray-300 hover:text-orange-400 transition-colors duration-200 hover:underline"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold mb-6 text-orange-400">Our Services</h3>
            <ul className="space-y-3">
              {[
                { icon: Plane, text: 'Flight Booking' },
                { icon: Train, text: 'Train Reservation' },
                { icon: Bus, text: 'Bus Tickets' },
                { icon: Building, text: 'Hotel Booking' }
              ].map((service, index) => (
                <li key={index} className="flex items-center space-x-2">
                  <service.icon className="h-4 w-4 text-orange-400" />
                  <a 
                    href="#" 
                    className="text-gray-300 hover:text-orange-400 transition-colors duration-200"
                  >
                    {service.text}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h4 className="font-semibold mb-3 text-orange-400">Popular Routes</h4>
              <ul className="space-y-2 text-sm">
                {['Delhi to Mumbai', 'Bangalore to Chennai', 'Kolkata to Goa', 'Pune to Hyderabad'].map((route, index) => (
                  <li key={index}>
                    <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-200">
                      {route}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold mb-6 text-orange-400">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-orange-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">
                    123 Travel Street,<br />
                    Mumbai, Maharashtra 400001<br />
                    India
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-orange-400" />
                <div>
                  <p className="text-gray-300">+91 1800-123-4567</p>
                  <p className="text-sm text-gray-400">24/7 Customer Support</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-orange-400" />
                <div>
                  <p className="text-gray-300">support@travelhub.com</p>
                  <p className="text-sm text-gray-400">We reply within 24 hours</p>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-8">
              <h4 className="font-semibold mb-3 text-orange-400">Newsletter</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-white placeholder-gray-400"
                />
                <button className="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 rounded-r-lg transition-all duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2024 TravelHub. All rights reserved. | Made with ❤️ in India
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-200">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-wrap justify-center items-center space-x-8 space-y-4">
            <div className="flex items-center space-x-2 text-gray-400">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">✓</span>
              </div>
              <span className="text-sm">SSL Secured</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">₹</span>
              </div>
              <span className="text-sm">100% Safe Payments</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">24</span>
              </div>
              <span className="text-sm">24/7 Support</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">★</span>
              </div>
              <span className="text-sm">Trusted by 10M+ Users</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;