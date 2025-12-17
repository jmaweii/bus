import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Bus, Booking, User } from './types';

// Mock Data
const MOCK_BUSES: Bus[] = [
  {
    id: '1',
    from: 'Manila',
    to: 'Baguio',
    date: '2025-07-15',
    departureTime: '08:00 AM',
    arrivalTime: '02:00 PM',
    price: 450,
    totalSeats: 24,
    availableSeats: 12,
    company: 'Victory Liner'
  },
  {
    id: '2',
    from: 'Manila',
    to: 'Baguio',
    date: '2025-07-15',
    departureTime: '01:30 PM',
    arrivalTime: '07:30 PM',
    price: 500,
    totalSeats: 24,
    availableSeats: 5,
    company: 'Joy Bus'
  },
  {
    id: '3',
    from: 'Cubao',
    to: 'La Union',
    date: '2025-07-16',
    departureTime: '06:00 AM',
    arrivalTime: '11:00 AM',
    price: 600,
    totalSeats: 30,
    availableSeats: 20,
    company: 'Partas'
  }
];

interface AppContextType {
  user: User | null;
  login: (email: string, name: string) => void;
  logout: () => void;
  buses: Bus[];
  bookings: Booking[];
  addBooking: (booking: Booking) => void;
  cancelBooking: (id: string) => void;
  getBusById: (id: string) => Bus | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [buses, setBuses] = useState<Bus[]>(MOCK_BUSES);
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Simulate persistent data
  useEffect(() => {
    const savedUser = localStorage.getItem('busgo_user');
    const savedBookings = localStorage.getItem('busgo_bookings');
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedBookings) setBookings(JSON.parse(savedBookings));
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem('busgo_user', JSON.stringify(user));
    else localStorage.removeItem('busgo_user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('busgo_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const login = (email: string, name: string) => {
    setUser({ email, name });
  };

  const logout = () => {
    setUser(null);
  };

  const addBooking = (booking: Booking) => {
    setBookings(prev => [booking, ...prev]);
    // Decrease seat count for demo purposes
    setBuses(prev => prev.map(bus => 
      bus.id === booking.busId 
        ? { ...bus, availableSeats: bus.availableSeats - 1 } 
        : bus
    ));
  };

  const cancelBooking = (id: string) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'cancelled' } : b));
  };

  const getBusById = (id: string) => buses.find(b => b.id === id);

  return (
    <AppContext.Provider value={{ user, login, logout, buses, bookings, addBooking, cancelBooking, getBusById }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
