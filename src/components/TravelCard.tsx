import React from 'react';
import { Clock, Star, Users, Plane, Train, Bus, MapPin, Armchair } from 'lucide-react';
import { Travel } from '../types';

interface TravelCardProps {
  travel: Travel;
  onSelect: () => void;
}

const TravelCard: React.FC<TravelCardProps> = ({ travel, onSelect }) => {
  const getIcon = () => {
    switch (travel.type) {
      case 'flight':
        return <Plane className="h-6 w-6" />;
      case 'train':
        return <Train className="h-6 w-6" />;
      case 'bus':
        return <Bus className="h-6 w-6" />;
    }
  };

  const getTypeColor = () => {
    switch (travel.type) {
      case 'flight':
        return 'from-blue-500 to-cyan-500';
      case 'train':
        return 'from-green-500 to-emerald-500';
      case 'bus':
        return 'from-orange-500 to-red-500';
    }
  };

  const getClassInfo = () => {
    if (travel.type === 'train' && travel.trainClass) {
      const classNames = {
        general: 'General',
        sleeper: 'Sleeper (SL)',
        '3ac': '3rd AC (3A)',
        '2ac': '2nd AC (2A)',
        '1ac': '1st AC (1A)'
      };
      return classNames[travel.trainClass as keyof typeof classNames] || travel.trainClass;
    } else if (travel.type === 'flight' && travel.flightClass) {
      const classNames = {
        economy: 'Economy',
        premium: 'Premium Economy',
        business: 'Business',
        first: 'First Class'
      };
      return classNames[travel.flightClass as keyof typeof classNames] || travel.flightClass;
    } else if (travel.type === 'bus' && travel.busType) {
      const typeNames = {
        ordinary: 'Ordinary',
        ac: 'AC Seater',
        sleeper: 'AC Sleeper',
        volvo: 'Volvo AC'
      };
      return typeNames[travel.busType as keyof typeof typeNames] || travel.busType;
    }
    return '';
  };

  const getCurrentClassAvailability = () => {
    if (!travel.seatAvailability) return travel.availableSeats;
    
    if (travel.type === 'train' && travel.trainClass) {
      return travel.seatAvailability[travel.trainClass as keyof typeof travel.seatAvailability] || 0;
    } else if (travel.type === 'flight' && travel.flightClass) {
      return travel.seatAvailability[travel.flightClass as keyof typeof travel.seatAvailability] || 0;
    } else if (travel.type === 'bus' && travel.busType) {
      return travel.seatAvailability[travel.busType as keyof typeof travel.seatAvailability] || 0;
    }
    
    return travel.availableSeats;
  };
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-xl hover:shadow-2xl border border-gray-200 dark:border-gray-700 transform hover:scale-105 transition-all duration-300 group">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-3 bg-gradient-to-r ${getTypeColor()} rounded-xl text-white group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
            {getIcon()}
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-900 dark:text-white">{travel.company}</h3>
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 text-yellow-500 fill-current" />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{travel.rating.toFixed(1)}</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <span className={`px-4 py-2 bg-gradient-to-r ${getTypeColor()} text-white text-sm font-bold rounded-full capitalize block mb-2 shadow-lg`}>
            {travel.type}
          </span>
          {getClassInfo() && (
            <span className="text-xs text-gray-600 dark:text-gray-400 font-semibold bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
              {getClassInfo()}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <MapPin className="h-4 w-4 text-green-600" />
            <span className="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wide">From</span>
          </div>
          <div className="font-bold text-gray-900 dark:text-white text-sm">{travel.from.name}</div>
          <div className="text-xl font-bold text-green-600 dark:text-green-400">{travel.departure}</div>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <Clock className="h-4 w-4 text-blue-600" />
            <span className="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Duration</span>
          </div>
          <div className="text-sm font-semibold text-gray-600 dark:text-gray-400">{travel.duration}</div>
          <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full mt-2">
            <div className="h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse" style={{ width: '70%' }}></div>
          </div>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <MapPin className="h-4 w-4 text-red-600" />
            <span className="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wide">To</span>
          </div>
          <div className="font-bold text-gray-900 dark:text-white text-sm">{travel.to.name}</div>
          <div className="text-xl font-bold text-red-600 dark:text-red-400">{travel.arrival}</div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Users className="h-4 w-4 text-orange-500" />
            <span className="text-sm font-semibold text-orange-600 dark:text-orange-400">{getCurrentClassAvailability()} seats left</span>
          </div>
          {travel.type === 'train' && travel.seatAvailability && (
            <div className="flex items-center space-x-1">
              <Armchair className="h-4 w-4 text-blue-600" />
              <span className="text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded-full">Multiple classes</span>
            </div>
          )}
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">₹{travel.price.toLocaleString()}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">per person</div>
        </div>
      </div>

      <button
        onClick={onSelect}
        className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-lg font-bold text-lg transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl"
      >
        BOOK NOW
      </button>
    </div>
  );
};

export default TravelCard;