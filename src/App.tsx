import React, { useState } from "react";
import { motion } from "framer-motion";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import CursorTrail from "./components/CursorTrail";
import FlightsPage from "./pages/FlightsPage";
import TrainsPage from "./pages/TrainsPage";
import BusesPage from "./pages/BusesPage";
import HotelsPage from "./pages/HotelsPage";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { PageType } from "./types";

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>("home");

  const handlePageChange = (page: PageType) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case "flights":
        return <FlightsPage />;
      case "trains":
        return <TrainsPage />;
      case "buses":
        return <BusesPage />;
      case "hotels":
        return <HotelsPage />;
      default:
        return <HomePage onBookingClick={handlePageChange} />;
    }
  };

  return (
    <ThemeProvider>
      <AuthProvider>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900 transition-colors duration-500">
          <CursorTrail />
          <Header currentPage={currentPage} onPageChange={handlePageChange} />

          <main>{renderPage()}</main>

          <Footer />

          {/* Chatbot */}
          <Chatbot />
        </div>
      </AuthProvider>
    </ThemeProvider>
  );
}

// Home Page Component
const HomePage: React.FC<{ onBookingClick: (type: PageType) => void }> = ({
  onBookingClick,
}) => {
  return (
    <div className="pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6">
            Your Journey,{" "}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
              Simplified
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto">
            Book flights, trains, buses, and hotels with ease. Compare prices,
            select seats, and travel with confidence across India.
          </p>

          {/* Travel Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              {
                type: "flights" as PageType,
                icon: "✈️",
                title: "Flights",
                desc: "Book from 500+ airlines",
                color: "from-blue-500 to-cyan-500",
                hoverColor: "hover:shadow-blue-500/25",
              },
              {
                type: "trains" as PageType,
                icon: "🚂",
                title: "Trains",
                desc: "Travel across 1000+ routes",
                color: "from-green-500 to-emerald-500",
                hoverColor: "hover:shadow-green-500/25",
              },
              {
                type: "buses" as PageType,
                icon: "🚌",
                title: "Buses",
                desc: "Choose from 2000+ operators",
                color: "from-orange-500 to-red-500",
                hoverColor: "hover:shadow-orange-500/25",
              },
              {
                type: "hotels" as PageType,
                icon: "🏨",
                title: "Hotels",
                desc: "Stay at 10,000+ properties",
                color: "from-purple-500 to-pink-500",
                hoverColor: "hover:shadow-purple-500/25",
              },
            ].map((option, index) => (
              <motion.div
                key={option.type}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                onClick={() => onBookingClick(option.type)}
                className={`bg-white/10 dark:bg-gray-900/20 backdrop-blur-xl rounded-3xl p-8 text-center shadow-2xl border border-white/20 dark:border-gray-700/20 cursor-pointer transform transition-all duration-500 ${option.hoverColor} hover:shadow-2xl group`}
              >
                <div
                  className={`inline-flex p-6 bg-gradient-to-r ${option.color} rounded-3xl mb-6 shadow-2xl group-hover:scale-110 transition-transform duration-300`}
                >
                  <span className="text-5xl">{option.icon}</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  {option.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {option.desc}
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-8 py-3 bg-gradient-to-r ${option.color} text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300`}
                >
                  Book Now
                </motion.button>
              </motion.div>
            ))}
          </div>

          {/* Features Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🎯",
                title: "Best Prices",
                description:
                  "Compare prices from multiple operators and get the best deals",
              },
              {
                icon: "🔒",
                title: "Secure Booking",
                description:
                  "Your data is safe with our advanced security measures",
              },
              {
                icon: "📱",
                title: "24/7 Support",
                description:
                  "Get help whenever you need with our AI-powered chatbot",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/10 dark:bg-gray-900/20 backdrop-blur-xl rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transform transition-all duration-300 border border-white/20 dark:border-gray-700/20"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default App;
