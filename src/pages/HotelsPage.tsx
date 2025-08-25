import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building, Star, MapPin, Wifi, Car, Coffee, Dumbbell, X } from 'lucide-react';

const HotelsPage: React.FC = () => {
  const [selectedHotel, setSelectedHotel] = useState<any>(null);
  const [showHotelModal, setShowHotelModal] = useState(false);

  const hotels = [
    {
      id: 1,
      name: 'Grand Palace Hotel',
      location: 'Mumbai, Maharashtra',
      rating: 4.8,
      price: 8500,
      image: 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800',
      amenities: ['Free WiFi', 'Pool', 'Gym', 'Restaurant']
    },
    {
      id: 2,
      name: 'Royal Heritage Resort',
      location: 'Jaipur, Rajasthan',
      rating: 4.9,
      price: 12000,
      image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800',
      amenities: ['Spa', 'Free WiFi', 'Pool', 'Parking']
    },
    {
      id: 3,
      name: 'Coastal Paradise',
      location: 'Goa',
      rating: 4.7,
      price: 6500,
      image: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=800',
      amenities: ['Beach Access', 'Pool', 'Restaurant', 'Bar']
    },
    {
      id: 4,
      name: 'Mountain View Lodge',
      location: 'Shimla, Himachal Pradesh',
      rating: 4.6,
      price: 4500,
      image: 'https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=800',
      amenities: ['Mountain View', 'Fireplace', 'Restaurant', 'Parking']
    },
    {
      id: 5,
      name: 'Tech City Hotel',
      location: 'Bangalore, Karnataka',
      rating: 4.5,
      price: 7000,
      image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
      amenities: ['Business Center', 'Free WiFi', 'Gym', 'Conference Room']
    },
    {
      id: 6,
      name: 'Cultural Heritage Hotel',
      location: 'Delhi',
      rating: 4.4,
      price: 9500,
      image: 'https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=800',
      amenities: ['Heritage Tours', 'Restaurant', 'Spa', 'Free WiFi']
    }
  ];

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'free wifi':
        return <Wifi className="h-4 w-4" />;
      case 'parking':
        return <Car className="h-4 w-4" />;
      case 'restaurant':
        return <Coffee className="h-4 w-4" />;
      case 'gym':
        return <Dumbbell className="h-4 w-4" />;
      default:
        return <Star className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-6">
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="p-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl shadow-2xl"
            >
              <Building className="h-16 w-16 text-white" />
            </motion.div>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Find Your{' '}
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-800 bg-clip-text text-transparent">
              Perfect Stay
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Discover amazing hotels across India with the best prices and amenities
          </p>

          {/* Hotel Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '🏨', label: 'Hotels', count: '10,000+', color: 'from-purple-500 to-pink-500' },
              { icon: '🌟', label: 'Cities', count: '300+', color: 'from-pink-500 to-rose-500' },
              { icon: '⭐', label: 'Rating', count: '4.5/5', color: 'from-rose-500 to-red-500' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/10 dark:bg-gray-900/20 backdrop-blur-xl rounded-2xl p-6 text-center shadow-lg border border-white/20 dark:border-gray-700/20"
              >
                <div className={`inline-flex p-4 bg-gradient-to-r ${stat.color} rounded-2xl mb-4 shadow-lg`}>
                  <span className="text-3xl">{stat.icon}</span>
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.count}</div>
                <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Hotels Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {hotels.map((hotel, index) => (
            <motion.div
              key={hotel.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-white/10 dark:bg-gray-900/20 backdrop-blur-xl rounded-2xl overflow-hidden shadow-lg border border-white/20 dark:border-gray-700/20 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur rounded-full px-3 py-1 flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">{hotel.rating}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{hotel.name}</h3>
                <div className="flex items-center space-x-1 mb-4">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600 dark:text-gray-400">{hotel.location}</span>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {hotel.amenities.map((amenity, idx) => (
                    <div key={idx} className="flex items-center space-x-1 bg-gray-100 dark:bg-gray-800 rounded-full px-3 py-1">
                      {getAmenityIcon(amenity)}
                      <span className="text-xs text-gray-600 dark:text-gray-400">{amenity}</span>
                    </div>
                  ))}
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">₹{hotel.price.toLocaleString()}</span>
                    <span className="text-gray-500 dark:text-gray-400 text-sm">/night</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl"
                  >
                    Book Now
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Coming Soon Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-16 bg-white/10 dark:bg-gray-900/20 backdrop-blur-xl rounded-2xl p-8 shadow-lg border border-white/20 dark:border-gray-700/20"
        >
          <div className="text-6xl mb-4">🚧</div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Hotel Booking Coming Soon!
          </h3>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            We're working hard to bring you the best hotel booking experience. 
            Stay tuned for amazing deals and seamless reservations!
          </p>
        </motion.div>
      </div>

      {/* Hotel Details Modal */}
      {showHotelModal && selectedHotel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-2xl bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="relative">
              <img
                src={selectedHotel.image}
                alt={selectedHotel.name}
                className="w-full h-64 object-cover"
              />
              <button
                onClick={() => setShowHotelModal(false)}
                className="absolute top-4 right-4 p-2 bg-white/90 dark:bg-gray-900/90 rounded-full hover:bg-white dark:hover:bg-gray-900 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {selectedHotel.name}
              </h2>
              <div className="flex items-center space-x-2 mb-4">
                <MapPin className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600 dark:text-gray-400">{selectedHotel.location}</span>
                <div className="flex items-center space-x-1 ml-4">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="font-semibold">{selectedHotel.rating}</span>
                </div>
              </div>
              
              <div className="mb-6">
                <h3 className="font-semibold mb-2">Amenities</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedHotel.amenities.map((amenity: string, idx: number) => (
                    <span key={idx} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm">
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-3xl font-bold text-gray-900 dark:text-white">
                    ₹{selectedHotel.price.toLocaleString()}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400">/night</span>
                </div>
                <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 font-semibold shadow-lg">
                  Book Now
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default HotelsPage;