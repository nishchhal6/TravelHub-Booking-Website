export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface City {
  id: string;
  name: string;
  state: string;
  code: string;
}

export interface Travel {
  id: string;
  type: 'flight' | 'train' | 'bus';
  from: City;
  to: City;
  departure: string;
  arrival: string;
  duration: string;
  price: number;
  availableSeats: number;
  company: string;
  rating: number;
  trainClass?: string;
  flightClass?: string;
  busType?: string;
  seatAvailability?: {
    general?: number;
    sleeper?: number;
    '3ac'?: number;
    '2ac'?: number;
    '1ac'?: number;
    economy?: number;
    premium?: number;
    business?: number;
    first?: number;
    ordinary?: number;
    ac?: number;
    volvo?: number;
  };
}

export interface Booking {
  id: string;
  travel: Travel;
  passengers: number;
  seats: string[];
  totalPrice: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  bookingDate: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export type PageType = 'home' | 'flights' | 'trains' | 'buses' | 'hotels';