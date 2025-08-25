import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Calendar, Users, Search } from 'lucide-react';
import { cities } from '../data/cities';
import { City, PageType } from '../types';

interface BookingOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (data: BookingData) => void;
  travelType: PageType;
}

export interface BookingData {
  from: City;
  to: City;
  date: string;
  passengers: number;
  travelType: 'flights' | 'trains' | 'buses';
}

const BookingOverlay: React.FC<BookingOverlayProps> = ({ isOpen, onClose, onComplete, travelType }) => {
  const [bookingData, setBookingData] = useState<BookingData>({
    from: cities[0],
    to: cities[1],
    date: new Date().toISOString().split('T')[0],
    passengers: 1,
    travelType
  });

  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);
  const [fromQuery, setFromQuery] = useState(bookingData.from.name);
  const [toQuery, setToQuery] = useState(bookingData.to.name);

  const filteredFromCities = cities.filter(city =>
    city.name.toLowerCase().includes(fromQuery.toLowerCase()) ||
    city.state.toLowerCase().includes(fromQuery.toLowerCase())
  );

  const filteredToCities = cities.filter(city =>
    city.name.toLowerCase().includes(toQuery.toLowerCase()) ||
    city.state.toLowerCase().includes(toQuery.toLowerCase()) &&
    city.id !== bookingData.from.id
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(bookingData);
  };

  const getTravelIcon = () => {
    switch (travelType) {
      case 'flights': return '✈️';
      case 'trains': return '🚂';
      case 'buses': return '🚌';
      default: return '🚀';
    }
  };

  const getTravelTitle = () => {
    switch (travelType) {
      case 'flights': return 'Book Your Flight';
      case 'trains': return 'Book Your Train';
      case 'buses': return 'Book Your Bus';
      default: return 'Book Your Travel';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-lg"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="w-full max-w-2xl bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 p-8 text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-4xl">{getTravelIcon()}</div>
                    <h2 className="text-3xl font-bold">{getTravelTitle()}</h2>
                  </div>
                  <button
                    onClick={onClose}
                    className="p-2 hover:bg-white/20 rounded-xl transition-all duration-300 transform hover:scale-110"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
                <p className="text-white/90 text-lg">
                  Fill in your travel details to unlock amazing deals
                </p>
              </div>
              
              {/* Animated background elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* From City */}
                <div className="relative">
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    <MapPin className="inline h-4 w-4 mr-2 text-green-500" />
                    From
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={fromQuery}
                      onChange={(e) => {
                        setFromQuery(e.target.value);
                        setShowFromDropdown(true);
                      }}
                      onFocus={() => setShowFromDropdown(true)}
                      className="w-full px-4 py-4 bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-lg font-medium"
                      placeholder="Select departure city"
                    />
                    <AnimatePresence>
                      {showFromDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute z-20 w-full mt-2 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 max-h-60 overflow-y-auto"
                        >
                          {filteredFromCities.map((city) => (
                            <button
                              key={city.id}
                              type="button"
                              onClick={() => {
                                setBookingData(prev => ({ ...prev, from: city }));
                                setFromQuery(city.name);
                                setShowFromDropdown(false);
                              }}
                              className="w-full text-left px-4 py-3 hover:bg-blue-50 dark:hover:bg-gray-700 transition-all duration-200 first:rounded-t-2xl last:rounded-b-2xl transform hover:scale-[1.02]"
                            >
                              <div className="font-semibold text-gray-900 dark:text-white">{city.name}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{city.state}</div>
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* To City */}
                <div className="relative">
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    <MapPin className="inline h-4 w-4 mr-2 text-red-500" />
                    To
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={toQuery}
                      onChange={(e) => {
                        setToQuery(e.target.value);
                        setShowToDropdown(true);
                      }}
                      onFocus={() => setShowToDropdown(true)}
                      className="w-full px-4 py-4 bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-lg font-medium"
                      placeholder="Select destination city"
                    />
                    <AnimatePresence>
                      {showToDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute z-20 w-full mt-2 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 max-h-60 overflow-y-auto"
                        >
                          {filteredToCities.map((city) => (
                            <button
                              key={city.id}
                              type="button"
                              onClick={() => {
                                setBookingData(prev => ({ ...prev, to: city }));
                                setToQuery(city.name);
                                setShowToDropdown(false);
                              }}
                              className="w-full text-left px-4 py-3 hover:bg-blue-50 dark:hover:bg-gray-700 transition-all duration-200 first:rounded-t-2xl last:rounded-b-2xl transform hover:scale-[1.02]"
                            >
                              <div className="font-semibold text-gray-900 dark:text-white">{city.name}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{city.state}</div>
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Date */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    <Calendar className="inline h-4 w-4 mr-2 text-blue-500" />
                    Travel Date
                  </label>
                  <input
                    type="date"
                    value={bookingData.date}
                    onChange={(e) => setBookingData(prev => ({ ...prev, date: e.target.value }))}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-4 bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-lg font-medium"
                  />
                </div>

                {/* Passengers */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    <Users className="inline h-4 w-4 mr-2 text-purple-500" />
                    Passengers
                  </label>
                  <select
                    value={bookingData.passengers}
                    onChange={(e) => setBookingData(prev => ({ ...prev, passengers: parseInt(e.target.value) }))}
                    className="w-full px-4 py-4 bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-lg font-medium"
                  >
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num} Passenger{num > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 hover:from-blue-700 hover:via-purple-700 hover:to-cyan-700 text-white rounded-2xl font-bold text-xl shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center space-x-3"
              >
                <Search className="h-6 w-6" />
                <span>Search {travelType === 'flights' ? 'Flights' : travelType === 'trains' ? 'Trains' : 'Buses'}</span>
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BookingOverlay;