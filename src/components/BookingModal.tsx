import React, { useState } from 'react';
import { X, CreditCard, Check, User, Phone, Mail, Calendar } from 'lucide-react';
import { Travel } from '../types';
import { useAuth } from '../context/AuthContext';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  travel: Travel | null;
  passengers: number;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, travel, passengers }) => {
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [passengerDetails, setPassengerDetails] = useState<Array<{
    name: string;
    age: string;
    gender: 'male' | 'female' | 'other';
  }>>([]);
  const [paymentMethod, setPaymentMethod] = useState('card');

  React.useEffect(() => {
    if (passengers > 0) {
      setPassengerDetails(Array(passengers).fill(0).map(() => ({
        name: '',
        age: '',
        gender: 'male'
      })));
    }
  }, [passengers]);

  const generateSeats = (type: string) => {
    const seatLayouts = {
      flight: { rows: 30, seatsPerRow: ['A', 'B', 'C', 'D', 'E', 'F'] },
      train: { rows: 24, seatsPerRow: ['1', '2', '3', '4', '5', '6', '7', '8'] },
      bus: { rows: 12, seatsPerRow: ['A', 'B', 'C', 'D'] }
    };

    const layout = seatLayouts[type as keyof typeof seatLayouts];
    const seats = [];
    
    for (let row = 1; row <= layout.rows; row++) {
      for (const seat of layout.seatsPerRow) {
        seats.push(`${row}${seat}`);
      }
    }
    
    // Mark some seats as occupied (random)
    const occupiedSeats = seats.slice(0, Math.floor(Math.random() * seats.length * 0.3));
    
    return seats.map(seat => ({
      id: seat,
      isOccupied: occupiedSeats.includes(seat),
      isSelected: selectedSeats.includes(seat)
    }));
  };

  const toggleSeat = (seatId: string) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else if (selectedSeats.length < passengers) {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const totalPrice = travel ? travel.price * passengers : 0;
  const taxesAndFees = Math.round(totalPrice * 0.1);
  const finalTotal = totalPrice + taxesAndFees;

  const handleBooking = () => {
    // Simulate booking process
    setStep(4);
    setTimeout(() => {
      alert('Booking Confirmed! Check your email for details.');
      onClose();
      setStep(1);
      setSelectedSeats([]);
    }, 2000);
  };

  if (!isOpen || !travel) return null;

  const seats = generateSeats(travel.type);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-4xl bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Complete Your Booking
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors duration-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="px-6 py-4 bg-gray-50 dark:bg-gray-800/50">
          <div className="flex items-center space-x-4">
            {[
              { step: 1, label: 'Seats', icon: '🪑' },
              { step: 2, label: 'Passengers', icon: '👥' },
              { step: 3, label: 'Payment', icon: '💳' },
              { step: 4, label: 'Confirm', icon: '✅' }
            ].map(({ step: stepNum, label, icon }) => (
              <div key={stepNum} className={`flex items-center space-x-2 ${step >= stepNum ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                  step >= stepNum ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700'
                }`}>
                  {step > stepNum ? <Check className="h-4 w-4" /> : stepNum}
                </div>
                <span className="font-medium">{label}</span>
                {stepNum < 4 && <span className="text-gray-300">→</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="p-6">
          {/* Step 1: Seat Selection */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-4">Select Your Seats</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Choose {passengers} seat{passengers > 1 ? 's' : ''} for your journey
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6">
                <div className="grid grid-cols-8 gap-2 max-h-64 overflow-y-auto">
                  {seats.slice(0, 96).map((seat) => (
                    <button
                      key={seat.id}
                      onClick={() => !seat.isOccupied && toggleSeat(seat.id)}
                      disabled={seat.isOccupied}
                      className={`w-8 h-8 rounded text-xs font-semibold transition-all duration-200 ${
                        seat.isOccupied
                          ? 'bg-red-200 text-red-800 cursor-not-allowed'
                          : seat.isSelected
                          ? 'bg-blue-600 text-white transform scale-110'
                          : 'bg-green-200 text-green-800 hover:bg-green-300 hover:scale-105'
                      }`}
                    >
                      {seat.id}
                    </button>
                  ))}
                </div>

                <div className="flex items-center space-x-6 mt-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-green-200 rounded"></div>
                    <span className="text-sm">Available</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-blue-600 rounded"></div>
                    <span className="text-sm">Selected</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-red-200 rounded"></div>
                    <span className="text-sm">Occupied</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Selected seats: {selectedSeats.join(', ') || 'None'}
                </div>
                <button
                  onClick={() => setStep(2)}
                  disabled={selectedSeats.length !== passengers}
                  className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Passenger Details */}
          {step === 2 && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold">Passenger Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {passengerDetails.map((passenger, index) => (
                  <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
                    <h4 className="font-medium mb-4">Passenger {index + 1}</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Full Name</label>
                        <input
                          type="text"
                          value={passenger.name}
                          onChange={(e) => {
                            const updated = [...passengerDetails];
                            updated[index].name = e.target.value;
                            setPassengerDetails(updated);
                          }}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700"
                          placeholder="Enter full name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Age</label>
                        <input
                          type="number"
                          value={passenger.age}
                          onChange={(e) => {
                            const updated = [...passengerDetails];
                            updated[index].age = e.target.value;
                            setPassengerDetails(updated);
                          }}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700"
                          placeholder="Age"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Gender</label>
                        <select
                          value={passenger.gender}
                          onChange={(e) => {
                            const updated = [...passengerDetails];
                            updated[index].gender = e.target.value as 'male' | 'female' | 'other';
                            setPassengerDetails(updated);
                          }}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700"
                        >
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-2 bg-gray-600 text-white rounded-xl hover:bg-gray-700 transition-all duration-200"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={!passengerDetails.every(p => p.name && p.age)}
                  className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold">Payment Details</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h4 className="font-medium mb-4">Payment Method</h4>
                    <div className="space-y-2">
                      {[
                        { id: 'card', label: 'Credit/Debit Card', icon: <CreditCard className="h-4 w-4" /> },
                        { id: 'upi', label: 'UPI Payment', icon: '📱' },
                        { id: 'wallet', label: 'Digital Wallet', icon: '💰' }
                      ].map(method => (
                        <button
                          key={method.id}
                          onClick={() => setPaymentMethod(method.id)}
                          className={`w-full flex items-center space-x-3 p-4 border-2 rounded-xl transition-all duration-200 ${
                            paymentMethod === method.id
                              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                              : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                          }`}
                        >
                          {typeof method.icon === 'string' ? (
                            <span className="text-lg">{method.icon}</span>
                          ) : (
                            method.icon
                          )}
                          <span className="font-medium">{method.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Card Number</label>
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-1">Expiry</label>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">CVV</label>
                          <input
                            type="text"
                            placeholder="123"
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6">
                  <h4 className="font-medium mb-4">Booking Summary</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Route</span>
                      <span className="font-medium">{travel.from.name} → {travel.to.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Travel Date</span>
                      <span className="font-medium">Today</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Passengers</span>
                      <span className="font-medium">{passengers}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Seats</span>
                      <span className="font-medium">{selectedSeats.join(', ')}</span>
                    </div>
                    <hr className="border-gray-200 dark:border-gray-700" />
                    <div className="flex justify-between">
                      <span>Base Price</span>
                      <span>₹{totalPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Taxes & Fees</span>
                      <span>₹{taxesAndFees.toLocaleString()}</span>
                    </div>
                    <hr className="border-gray-200 dark:border-gray-700" />
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span>₹{finalTotal.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-2 bg-gray-600 text-white rounded-xl hover:bg-gray-700 transition-all duration-200"
                >
                  Back
                </button>
                <button
                  onClick={handleBooking}
                  className="px-8 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all duration-200 font-semibold"
                >
                  Pay ₹{finalTotal.toLocaleString()}
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {step === 4 && (
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto">
                <Check className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Booking Confirmed!
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Your ticket has been booked successfully. You will receive confirmation details via email.
                </p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6">
                <div className="text-sm space-y-2">
                  <div><strong>Booking ID:</strong> TH{Date.now()}</div>
                  <div><strong>Email:</strong> {user?.email}</div>
                  <div><strong>Total Paid:</strong> ₹{finalTotal.toLocaleString()}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingModal;