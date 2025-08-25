import React, { useState } from 'react';
import { Search, ArrowUpDown, Calendar, Users, MapPin } from 'lucide-react';
import { cities } from '../data/cities';
import { City } from '../types';

interface SearchFormProps {
  onSearch: (searchParams: SearchParams) => void;
  travelType: 'flight' | 'train' | 'bus';
}

export interface SearchParams {
  from: City;
  to: City;
  date: string;
  passengers: number;
  travelType: 'flight' | 'train' | 'bus';
  trainClass?: string;
  flightClass?: string;
  busType?: string;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSearch, travelType }) => {
  const [searchParams, setSearchParams] = useState<SearchParams>({
    from: cities[0],
    to: cities[1],
    date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0], // Tomorrow's date
    passengers: 1,
    travelType,
    trainClass: 'sleeper',
    flightClass: 'economy',
    busType: 'ac'
  });

  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);
  const [fromQuery, setFromQuery] = useState(searchParams.from.name);
  const [toQuery, setToQuery] = useState(searchParams.to.name);

  const filteredFromCities = cities.filter(city =>
    city.name.toLowerCase().includes(fromQuery.toLowerCase()) ||
    city.state.toLowerCase().includes(fromQuery.toLowerCase())
  );

  const filteredToCities = cities.filter(city =>
    city.name.toLowerCase().includes(toQuery.toLowerCase()) ||
    city.state.toLowerCase().includes(toQuery.toLowerCase()) &&
    city.id !== searchParams.from.id
  );

  const swapCities = () => {
    setSearchParams(prev => ({
      ...prev,
      from: prev.to,
      to: prev.from
    }));
    setFromQuery(searchParams.to.name);
    setToQuery(searchParams.from.name);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchParams);
  };

  const getIcon = () => {
    switch (travelType) {
      case 'flight': return '✈️';
      case 'train': return '🚂';
      case 'bus': return '🚌';
    }
  };

  const getTitle = () => {
    switch (travelType) {
      case 'flight': return 'Search Flights';
      case 'train': return 'Search Trains';
      case 'bus': return 'Search Buses';
    }
  };

  const getClassOptions = () => {
    switch (travelType) {
      case 'train':
        return [
          { value: 'general', label: 'General', price: '+₹0' },
          { value: 'sleeper', label: 'Sleeper (SL)', price: '+₹200' },
          { value: '3ac', label: '3rd AC (3A)', price: '+₹800' },
          { value: '2ac', label: '2nd AC (2A)', price: '+₹1200' },
          { value: '1ac', label: '1st AC (1A)', price: '+₹2000' }
        ];
      case 'flight':
        return [
          { value: 'economy', label: 'Economy', price: '+₹0' },
          { value: 'premium', label: 'Premium Economy', price: '+₹3000' },
          { value: 'business', label: 'Business', price: '+₹8000' },
          { value: 'first', label: 'First Class', price: '+₹15000' }
        ];
      case 'bus':
        return [
          { value: 'ordinary', label: 'Ordinary', price: '+₹0' },
          { value: 'ac', label: 'AC Seater', price: '+₹200' },
          { value: 'sleeper', label: 'AC Sleeper', price: '+₹400' },
          { value: 'volvo', label: 'Volvo AC', price: '+₹600' }
        ];
      default:
        return [];
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-2xl border border-gray-200 dark:border-gray-700 mb-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl text-white shadow-lg">
          <div className="text-2xl">{getIcon()}</div>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{getTitle()}</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">Find the best deals for your journey</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {/* From City */}
          <div className="relative">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wide">
              From
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-green-500" />
              <input
                type="text"
                value={fromQuery}
                onChange={(e) => {
                  setFromQuery(e.target.value);
                  setShowFromDropdown(true);
                }}
                onFocus={() => setShowFromDropdown(true)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 font-medium"
                placeholder="Select departure city"
              />
              {showFromDropdown && (
                <div className="absolute z-20 w-full mt-1 bg-white dark:bg-gray-800 rounded-lg shadow-2xl border border-gray-200 dark:border-gray-700 max-h-60 overflow-y-auto">
                  {filteredFromCities.map((city) => (
                    <button
                      key={city.id}
                      type="button"
                      onClick={() => {
                        setSearchParams(prev => ({ ...prev, from: city }));
                        setFromQuery(city.name);
                        setShowFromDropdown(false);
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-orange-50 dark:hover:bg-gray-700 hover:text-orange-600 transition-colors duration-200 first:rounded-t-lg last:rounded-b-lg"
                    >
                      <div className="font-semibold text-gray-900 dark:text-white">{city.name}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{city.state}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Swap Button */}
          <div className="flex items-end justify-center md:mt-8">
            <button
              type="button"
              onClick={swapCities}
              className="p-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full hover:from-orange-600 hover:to-red-600 transform hover:scale-110 hover:rotate-180 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <ArrowUpDown className="h-5 w-5" />
            </button>
          </div>

          {/* To City */}
          <div className="relative">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wide">
              To
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-red-500" />
              <input
                type="text"
                value={toQuery}
                onChange={(e) => {
                  setToQuery(e.target.value);
                  setShowToDropdown(true);
                }}
                onFocus={() => setShowToDropdown(true)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 font-medium"
                placeholder="Select destination city"
              />
              {showToDropdown && (
                <div className="absolute z-20 w-full mt-1 bg-white dark:bg-gray-800 rounded-lg shadow-2xl border border-gray-200 dark:border-gray-700 max-h-60 overflow-y-auto">
                  {filteredToCities.map((city) => (
                    <button
                      key={city.id}
                      type="button"
                      onClick={() => {
                        setSearchParams(prev => ({ ...prev, to: city }));
                        setToQuery(city.name);
                        setShowToDropdown(false);
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-orange-50 dark:hover:bg-gray-700 hover:text-orange-600 transition-colors duration-200 first:rounded-t-lg last:rounded-b-lg"
                    >
                      <div className="font-semibold text-gray-900 dark:text-white">{city.name}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{city.state}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wide">
              Journey Date
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-blue-500" />
              <input
                type="date"
                value={searchParams.date}
                onChange={(e) => setSearchParams(prev => ({ ...prev, date: e.target.value }))}
                min={new Date().toISOString().split('T')[0]}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 font-medium"
              />
            </div>
          </div>

          {/* Passengers */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wide">
              Passengers
            </label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-purple-500" />
              <select
                value={searchParams.passengers}
                onChange={(e) => setSearchParams(prev => ({ ...prev, passengers: parseInt(e.target.value) }))}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 font-medium appearance-none"
              >
                {[1, 2, 3, 4, 5, 6].map(num => (
                  <option key={num} value={num}>{num} Passenger{num > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
          {/* Class Selection */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wide">
              {travelType === 'train' ? 'Train Class' : travelType === 'flight' ? 'Flight Class' : 'Bus Type'}
            </label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {getClassOptions().map(option => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    if (travelType === 'train') {
                      setSearchParams(prev => ({ ...prev, trainClass: option.value }));
                    } else if (travelType === 'flight') {
                      setSearchParams(prev => ({ ...prev, flightClass: option.value }));
                    } else {
                      setSearchParams(prev => ({ ...prev, busType: option.value }));
                    }
                  }}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 text-center ${
                    (travelType === 'train' ? searchParams.trainClass : 
                     travelType === 'flight' ? searchParams.flightClass : 
                     searchParams.busType) === option.value
                      ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400'
                      : 'border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 hover:border-orange-300 hover:bg-orange-50 dark:hover:bg-orange-900/10'
                  }`}
                >
                  <div className="font-semibold text-sm">{option.label}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{option.price}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Search Button */}
        <div className="flex justify-center pt-4">
          <button
            type="submit"
            className="px-16 py-4 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-lg font-bold text-lg transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center space-x-3"
          >
            <Search className="h-5 w-5" />
            <span>SEARCH {travelType === 'flight' ? 'FLIGHTS' : travelType === 'train' ? 'TRAINS' : 'BUSES'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchForm;