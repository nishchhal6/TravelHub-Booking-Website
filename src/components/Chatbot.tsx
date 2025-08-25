import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { ChatMessage } from '../types';

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: 'Hello! I\'m your travel assistant. How can I help you today?',
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // OpenAI-like API call (you can replace with actual API)
  const generateAIResponse = async (userMessage: string): Promise<string> => {
    try {
      // Simulate API call with more intelligent responses
      const responses = {
        greeting: [
          "Hello! I'm your AI travel assistant. I can help you with bookings, travel information, and recommendations.",
          "Hi there! Ready to plan your next adventure? I'm here to help with all your travel needs.",
          "Welcome! I'm your personal travel guide. How can I make your journey amazing today?"
        ],
        booking: [
          "I can help you book flights, trains, and buses. Would you like me to guide you through the booking process?",
          "Booking is easy! Just select your travel type, choose your route, and I'll find the best options for you.",
          "Let me help you find the perfect travel option. What type of transport are you looking for?"
        ],
        price: [
          "Prices vary based on route, date, and availability. Use our search to get real-time pricing with the best deals!",
          "I can help you find competitive prices. Our platform compares rates from multiple operators to save you money.",
          "Looking for the best deals? I'll help you compare prices and find budget-friendly options."
        ],
        destinations: [
          "We cover all major Indian cities! From Mumbai to Delhi, Bangalore to Chennai - where would you like to go?",
          "Our network spans across India with 500+ destinations. Tell me your preferred destination and I'll show you options.",
          "Planning a trip? We have connections to all popular destinations across India. What's your dream location?"
        ],
        support: [
          "I'm here 24/7 to help! You can ask me about bookings, cancellations, refunds, or any travel-related questions.",
          "Need assistance? I can help with booking issues, travel tips, route information, and much more!",
          "My support covers everything from booking help to travel advice. What specific assistance do you need?"
        ]
      };

      const message = userMessage.toLowerCase();
      
      let responseCategory = 'support';
      if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
        responseCategory = 'greeting';
      } else if (message.includes('book') || message.includes('reservation') || message.includes('ticket')) {
        responseCategory = 'booking';
      } else if (message.includes('price') || message.includes('cost') || message.includes('fare') || message.includes('cheap')) {
        responseCategory = 'price';
      } else if (message.includes('destination') || message.includes('city') || message.includes('place') || message.includes('where')) {
        responseCategory = 'destinations';
      }

      const categoryResponses = responses[responseCategory as keyof typeof responses];
      const randomResponse = categoryResponses[Math.floor(Math.random() * categoryResponses.length)];
      
      return randomResponse;
    } catch (error) {
      return "I'm having trouble connecting right now. Please try again in a moment, or feel free to explore our booking options!";
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: inputValue,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    try {
      const aiResponse = await generateAIResponse(inputValue);
      const botResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    } catch (error) {
      const errorResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: "I'm experiencing some technical difficulties. Please try again or contact our support team.",
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 p-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full shadow-2xl hover:shadow-3xl transform transition-all duration-300 z-30"
          >
            <MessageCircle className="h-6 w-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-6 right-6 w-80 h-96 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 z-30 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-t-2xl">
              <div className="flex items-center space-x-2">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="p-2 bg-white/20 rounded-full"
                >
                  <Bot className="h-4 w-4" />
                </motion.div>
                <div>
                  <h3 className="font-semibold">AI Travel Assistant</h3>
                  <p className="text-xs opacity-90">🟢 Online now</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/20 rounded-full transition-colors duration-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-800/50">
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] p-3 rounded-2xl shadow-lg ${message.isUser 
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-br-sm' 
                    : 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-bl-sm border border-gray-200 dark:border-gray-600'
                  }`}>
                    <div className="flex items-start space-x-2">
                      {!message.isUser && (
                        <Bot className="h-4 w-4 mt-0.5 flex-shrink-0 text-blue-500" />
                      )}
                      <p className="text-sm leading-relaxed">{message.text}</p>
                      {message.isUser && (
                        <User className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="bg-white dark:bg-gray-700 p-3 rounded-2xl rounded-bl-sm shadow-lg border border-gray-200 dark:border-gray-600">
                    <div className="flex items-center space-x-2">
                      <Bot className="h-4 w-4 text-blue-500" />
                      <div className="flex space-x-1">
                        <motion.div 
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                          className="w-2 h-2 bg-blue-400 rounded-full"
                        />
                        <motion.div 
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                          className="w-2 h-2 bg-blue-400 rounded-full"
                        />
                        <motion.div 
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                          className="w-2 h-2 bg-blue-400 rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-b-2xl">
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything about travel..."
                  className="flex-1 px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping}
                  className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transform transition-all duration-300 disabled:opacity-50 disabled:transform-none shadow-lg"
                >
                  <Send className="h-4 w-4" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;