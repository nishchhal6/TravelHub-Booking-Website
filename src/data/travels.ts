import { Travel } from '../types';
import { cities } from './cities';

const getRandomCity = (exclude?: string) => {
  const availableCities = cities.filter(city => city.id !== exclude);
  return availableCities[Math.floor(Math.random() * availableCities.length)];
};

const generateTravelData = (): Travel[] => {
  const travels: Travel[] = [];
  const companies = {
    flight: ['IndiGo', 'Air India', 'SpiceJet', 'GoAir', 'Vistara'],
    train: ['Rajdhani', 'Shatabdi', 'Duronto', 'Garib Rath', 'Jan Shatabdi'],
    bus: ['RedBus', 'KSRTC', 'MSRTC', 'APSRTC', 'Volvo']
  };

  // Generate much more data to ensure search results
  const typeCounts = { flight: 200, train: 200, bus: 200 };
  let totalGenerated = 0;
  
  Object.entries(typeCounts).forEach(([travelType, count]) => {
    for (let i = 0; i < count; i++) {
      const type = travelType as 'flight' | 'train' | 'bus';
      
      // Generate more diverse route combinations
      const from = cities[Math.floor(Math.random() * cities.length)];
      const to = getRandomCity(from.id);
    
      const basePrice = type === 'flight' ? 3000 : type === 'train' ? 800 : 500;
      const priceVariation = Math.random() * basePrice * 0.8;
    
      const departureHour = Math.floor(Math.random() * 24);
      const departureMinute = Math.floor(Math.random() * 60);
      const durationHours = type === 'flight' ? 1 + Math.random() * 3 : type === 'train' ? 4 + Math.random() * 20 : 6 + Math.random() * 12;
    
      const departure = `${departureHour.toString().padStart(2, '0')}:${departureMinute.toString().padStart(2, '0')}`;
      const arrivalTime = new Date();
      arrivalTime.setHours(departureHour);
      arrivalTime.setMinutes(departureMinute);
      arrivalTime.setTime(arrivalTime.getTime() + durationHours * 60 * 60 * 1000);
      const arrival = `${arrivalTime.getHours().toString().padStart(2, '0')}:${arrivalTime.getMinutes().toString().padStart(2, '0')}`;
    
      const duration = `${Math.floor(durationHours)}h ${Math.floor((durationHours % 1) * 60)}m`;

      // Generate class-specific data
      let classData = {};
      let seatAvailability = {};
    
      if (type === 'train') {
        const trainClasses = ['general', 'sleeper', '3ac', '2ac', '1ac'];
        const selectedClass = trainClasses[Math.floor(Math.random() * trainClasses.length)];
        classData = { trainClass: selectedClass };
      
        // Generate seat availability for each class
        seatAvailability = {
          general: Math.floor(Math.random() * 100) + 20,
          sleeper: Math.floor(Math.random() * 80) + 10,
          '3ac': Math.floor(Math.random() * 60) + 5,
          '2ac': Math.floor(Math.random() * 40) + 3,
          '1ac': Math.floor(Math.random() * 20) + 1
        };
      } else if (type === 'flight') {
        const flightClasses = ['economy', 'premium', 'business', 'first'];
        const selectedClass = flightClasses[Math.floor(Math.random() * flightClasses.length)];
        classData = { flightClass: selectedClass };
      
        seatAvailability = {
          economy: Math.floor(Math.random() * 150) + 30,
          premium: Math.floor(Math.random() * 50) + 10,
          business: Math.floor(Math.random() * 30) + 5,
          first: Math.floor(Math.random() * 15) + 2
        };
      } else if (type === 'bus') {
        const busTypes = ['ordinary', 'ac', 'sleeper', 'volvo'];
        const selectedType = busTypes[Math.floor(Math.random() * busTypes.length)];
        classData = { busType: selectedType };
      
        seatAvailability = {
          ordinary: Math.floor(Math.random() * 40) + 10,
          ac: Math.floor(Math.random() * 35) + 8,
          sleeper: Math.floor(Math.random() * 30) + 6,
          volvo: Math.floor(Math.random() * 25) + 5
        };
      }
      
      travels.push({
        id: (totalGenerated + 1).toString(),
        type,
        from,
        to,
        departure,
        arrival,
        duration,
        price: Math.round(basePrice + priceVariation),
        availableSeats: Math.floor(Math.random() * 50) + 10,
        company: companies[type][Math.floor(Math.random() * companies[type].length)],
        rating: 3.5 + Math.random() * 1.5,
        ...classData,
        seatAvailability
      });
      totalGenerated++;
    }
  });

  return travels;
};

export const travels = generateTravelData();