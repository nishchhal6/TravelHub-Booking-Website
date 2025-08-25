import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bus, Clock, Star, MapPin } from 'lucide-react';
import SearchForm, { SearchParams } from '../components/SearchForm';
import SearchResults from '../components/SearchResults';
import BookingModal from '../components/BookingModal';
import { travels } from '../data/travels';
import { Travel } from '../types';

const BusesPage: React.FC = () => {
  const [selectedTravel, setSelectedTravel] = useState<Travel | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [searchResults, setSearchResults] = useState<Travel[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (searchParams: SearchParams) => {
    // Generate exact matching results for the search
    const exactResults = [];
    const companies = ['RedBus', 'KSRTC', 'MSRTC', 'APSRTC', 'Volvo', 'Orange Travels', 'SRS Travels', 'VRL Travels'];
    
    for (let i = 0; i < 8; i++) {
      const basePrice = searchParams.busType === 'ordinary' ? 300 : 
                       searchParams.busType === 'ac' ? 500 :
                       searchParams.busType === 'sleeper' ? 700 : 900;
      
      const departureHour = 6 + (i * 2);
      const departureMinute = Math.floor(Math.random() * 60);
      const durationHours = 6 + Math.random() * 10;
      
      const departure = `${departureHour.toString().padStart(2, '0')}:${departureMinute.toString().padStart(2, '0')}`;
      const arrivalTime = new Date();
      arrivalTime.setHours(departureHour);
      arrivalTime.setMinutes(departureMinute);
      arrivalTime.setTime(arrivalTime.getTime() + durationHours * 60 * 60 * 1000);
      const arrival = `${arrivalTime.getHours().toString().padStart(2, '0')}:${arrivalTime.getMinutes().toString().padStart(2, '0')}`;
      
      exactResults.push({
        id: `bus-${Date.now()}-${i}`,
        type: 'bus' as const,
        from: searchParams.from,
        to: searchParams.to,
        departure,
        arrival,
        duration: `${Math.floor(durationHours)}h ${Math.floor((durationHours % 1) * 60)}m`,
        price: Math.round(basePrice + (Math.random() * 300)),
        availableSeats: Math.floor(Math.random() * 40) + 5,
        company: companies[i % companies.length],
        rating: 3.5 + Math.random() * 1.5,
        busType: searchParams.busType,
        seatAvailability: {
          ordinary: Math.floor(Math.random() * 40) + 10,
          ac: Math.floor(Math.random() * 35) + 8,
          sleeper: Math.floor(Math.random() * 30) + 6,
          volvo: Math.floor(Math.random() * 25) + 5
        }
      });
    }
    
    setSearchResults(exactResults);
    setHasSearched(true);
  };

  const handleSelectTravel = (travel: Travel) => {
    setSelectedTravel(travel);
    setShowBookingModal(true);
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
                y: [0, -10, 0],
                rotate: [0, 2, -2, 0]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="p-6 bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl shadow-2xl"
            >
              <Bus className="h-16 w-16 text-white" />
            </motion.div>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Book Your{' '}
            <span className="bg-gradient-to-r from-orange-600 via-red-600 to-orange-800 bg-clip-text text-transparent">
              Bus Ride
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Comfortable and affordable bus travel across India. Choose from 2000+ operators
          </p>

          {/* Bus Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '🚌', label: 'Bus Operators', count: '2000+', color: 'from-orange-500 to-red-500' },
              { icon: '🛣️', label: 'Routes', count: '5000+', color: 'from-red-500 to-pink-500' },
              { icon: '⭐', label: 'Rating', count: '4.6/5', color: 'from-pink-500 to-purple-500' }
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

        {/* Search Form */}
        <SearchForm onSearch={handleSearch} travelType="bus" />

        {/* Search Results */}
        {hasSearched && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <SearchResults 
              results={searchResults} 
              onSelectTravel={handleSelectTravel}
            />
          </motion.div>
        )}

        {/* Default Bus Options */}
        {!hasSearched && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Popular Bus Routes
            </h2>
            <SearchResults 
              results={travels.filter(t => t.type === 'bus').slice(0, 9)} 
              onSelectTravel={handleSelectTravel}
            />
          </motion.div>
        )}

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
        >
          {[
            { icon: <Clock className="h-6 w-6" />, title: 'Flexible Timing', desc: 'Multiple departure times' },
            { icon: <Star className="h-6 w-6" />, title: 'Luxury Buses', desc: 'AC Volvo & sleeper buses' },
            { icon: '🛡️', title: 'Safe Travel', desc: 'GPS tracking & safety' },
            { icon: '💰', title: 'Best Prices', desc: 'Affordable fares' }
          ].map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white/10 dark:bg-gray-900/20 backdrop-blur-xl rounded-2xl p-6 text-center shadow-lg border border-white/20 dark:border-gray-700/20"
            >
              <div className="inline-flex p-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl mb-4 text-white">
                {typeof feature.icon === 'string' ? (
                  <span className="text-xl">{feature.icon}</span>
                ) : (
                  feature.icon
                )}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Booking Modal */}
      <BookingModal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        travel={selectedTravel}
        passengers={1}
      />
    </div>
  );
};

export default BusesPage;