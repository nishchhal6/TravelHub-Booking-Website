import React, { useState } from 'react';
import { Filter, SortAsc, ChevronDown } from 'lucide-react';
import { Travel } from '../types';
import TravelCard from './TravelCard';

interface SearchResultsProps {
  results: Travel[];
  onSelectTravel: (travel: Travel) => void;
}

const SearchResults: React.FC<SearchResultsProps> = ({ results, onSelectTravel }) => {
  const [sortBy, setSortBy] = useState('price');
  const [filterBy, setFilterBy] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const sortedAndFilteredResults = results
    .filter(travel => filterBy === 'all' || travel.type === filterBy)
    .sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price;
        case 'duration':
          return parseFloat(a.duration) - parseFloat(b.duration);
        case 'rating':
          return b.rating - a.rating;
        case 'departure':
          return a.departure.localeCompare(b.departure);
        default:
          return 0;
      }
    });

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="bg-white/10 dark:bg-gray-900/20 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/20 dark:border-gray-700/20">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {sortedAndFilteredResults.length} Travel Options Found
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Choose from flights, trains, and buses
            </p>
          </div>

          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            {/* Filter */}
            <div className="relative">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                <Filter className="h-4 w-4" />
                <span>Filter</span>
                <ChevronDown className="h-4 w-4" />
              </button>
              
              {showFilters && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-10">
                  {['all', 'flight', 'train', 'bus'].map((filter) => (
                    <button
                      key={filter}
                      onClick={() => {
                        setFilterBy(filter);
                        setShowFilters(false);
                      }}
                      className={`w-full text-left px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 capitalize first:rounded-t-xl last:rounded-b-xl ${
                        filterBy === filter ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' : ''
                      }`}
                    >
                      {filter === 'all' ? 'All Types' : `${filter}s`}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Sort */}
            <div className="flex items-center space-x-2">
              <SortAsc className="h-4 w-4 text-gray-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-gray-100 dark:bg-gray-800 border-0 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 transition-all duration-200"
              >
                <option value="price">Price (Low to High)</option>
                <option value="duration">Duration (Short to Long)</option>
                <option value="rating">Rating (High to Low)</option>
                <option value="departure">Departure Time</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {sortedAndFilteredResults.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {sortedAndFilteredResults.map((travel) => (
            <TravelCard
              key={travel.id}
              travel={travel}
              onSelect={() => onSelectTravel(travel)}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white/10 dark:bg-gray-900/20 backdrop-blur-xl rounded-2xl p-12 text-center shadow-lg border border-white/20 dark:border-gray-700/20">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No results found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try adjusting your search criteria or filters
          </p>
        </div>
      )}
    </div>
  );
};

export default SearchResults;