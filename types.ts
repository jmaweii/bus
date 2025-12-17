export interface Bus {
  id: string;
  from: string;
  to: string;
  date: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  totalSeats: number;
  availableSeats: number;
  company: string;
}

export interface Booking {
  id: string;
  busId: string;
  seatNumber: string;
  passengerName: string;
  bookingDate: string;
  status: 'confirmed' | 'cancelled';
  totalPrice: number;
}

export interface User {
  name: string;
  email: string;
}
