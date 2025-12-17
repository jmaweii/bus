import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './store';
import { Layout } from './components/Layout';
import { Button, Input, Card } from './components/UI';
import { MapPin, Calendar, CreditCard, CheckCircle, AlertCircle, ArrowRight, User as UserIcon, Mail, Lock, Bus as BusIcon, Clock, Search, Ticket } from 'lucide-react';

// --- SCREENS ---

// 1. Splash Screen
const Splash = () => {
  const navigate = useNavigate();
  const { user } = useApp();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate(user ? '/home' : '/login');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigate, user]);

  return (
    <div className="min-h-screen bg-primary-600 flex flex-col items-center justify-center text-white">
      <div className="p-4 bg-white/20 rounded-full mb-4 animate-bounce">
         <BusIcon size={48} strokeWidth={1.5} />
      </div>
      <h1 className="text-3xl font-bold tracking-tight mb-2">BusGo</h1>
      <p className="text-primary-100">Fast & Easy Bus Booking</p>
    </div>
  );
};

// 2. Auth Screen
const Login = () => {
  const navigate = useNavigate();
  const { login } = useApp();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, name || 'Traveler');
    navigate('/home');
  };

  return (
    <Layout hideNav>
      <div className="p-8 pt-20 flex flex-col h-full">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-primary-700 mb-2">{isRegister ? 'Create Account' : 'Welcome Back'}</h2>
          <p className="text-gray-500 text-sm">Sign in to manage your bookings</p>
        </div>

        <form onSubmit={handleAuth} className="flex-1">
          {isRegister && (
            <Input 
              placeholder="Full Name" 
              value={name} onChange={e => setName(e.target.value)} 
              icon={<UserIcon size={18} />}
              required 
            />
          )}
          <Input 
            placeholder="Email Address" 
            type="email" 
            value={email} onChange={e => setEmail(e.target.value)} 
            icon={<Mail size={18} />}
            required 
          />
          <Input 
            placeholder="Password" 
            type="password" 
            icon={<Lock size={18} />}
            required 
          />

          <Button type="submit" className="mt-4">
            {isRegister ? 'Register' : 'Sign In'}
          </Button>
        </form>

        <div className="text-center mt-6">
          <button 
            onClick={() => setIsRegister(!isRegister)}
            className="text-sm text-primary-600 font-semibold hover:underline"
          >
            {isRegister ? 'Already have an account? Login' : "Don't have an account? Register"}
          </button>
        </div>
      </div>
    </Layout>
  );
};

// 3. Home Dashboard
const Home = () => {
  const { user } = useApp();
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="bg-primary-600 text-white p-6 pb-12 rounded-b-[2.5rem]">
        <p className="opacity-80">Hello, {user?.name || 'Traveler'} 👋</p>
        <h2 className="text-2xl font-bold mt-1">Where to next?</h2>
      </div>

      <div className="px-6 -mt-8">
        <Card className="flex flex-col gap-4">
           <button 
             onClick={() => navigate('/find')}
             className="flex items-center gap-4 p-4 bg-primary-50 rounded-xl hover:bg-primary-100 transition-colors text-left group"
           >
             <div className="bg-primary-600 p-3 rounded-full text-white group-hover:scale-110 transition-transform">
               <Search size={20} />
             </div>
             <div>
               <h3 className="font-bold text-gray-900">Find a Bus</h3>
               <p className="text-xs text-gray-500">Book seats for your next trip</p>
             </div>
             <ArrowRight className="ml-auto text-primary-300" size={20} />
           </button>

           <button 
             onClick={() => navigate('/bookings')}
             className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left group"
           >
             <div className="bg-gray-800 p-3 rounded-full text-white group-hover:scale-110 transition-transform">
               <Ticket size={20} />
             </div>
             <div>
               <h3 className="font-bold text-gray-900">My Bookings</h3>
               <p className="text-xs text-gray-500">View active and past trips</p>
             </div>
             <ArrowRight className="ml-auto text-gray-300" size={20} />
           </button>
        </Card>

        <div className="mt-6">
          <h3 className="font-bold text-gray-800 mb-3 px-1">Popular Routes</h3>
          <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
            {['Manila → Baguio', 'Cubao → La Union', 'Pasay → Bicol'].map((route, i) => (
              <div key={i} className="min-w-[140px] h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-3 flex items-end text-white shadow-md text-sm font-medium">
                {route}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

// 4. Find Bus
const FindBus = () => {
  const navigate = useNavigate();
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');

  const handleSearch = () => {
    // In a real app, pass query params. Here we just navigate to list.
    navigate('/buses');
  };

  return (
    <Layout>
      <div className="p-6">
        <h2 className="text-xl font-bold mb-6 text-gray-800">Find Available Bus</h2>
        
        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase ml-1 mb-1 block">From</label>
            <Input 
              placeholder="Origin City" 
              value={from} 
              onChange={e => setFrom(e.target.value)}
              icon={<MapPin size={18} />} 
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase ml-1 mb-1 block">To</label>
            <Input 
              placeholder="Destination City" 
              value={to} 
              onChange={e => setTo(e.target.value)}
              icon={<MapPin size={18} />} 
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase ml-1 mb-1 block">Travel Date</label>
            <Input 
              type="date" 
              value={date} 
              onChange={e => setDate(e.target.value)}
              icon={<Calendar size={18} />} 
            />
          </div>

          <Button onClick={handleSearch} className="mt-4">
            Search Buses
          </Button>
        </div>
      </div>
    </Layout>
  );
};

// 5. Bus List
const BusList = () => {
  const { buses } = useApp();
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Available Buses</h2>
        {buses.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            No buses found for this date.
          </div>
        ) : (
          <div className="space-y-4">
            {buses.map(bus => (
              <div key={bus.id} className="bg-white rounded-2xl p-5 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-2">
                   <div>
                     <h3 className="font-bold text-lg text-gray-900">{bus.departureTime}</h3>
                     <p className="text-xs text-gray-500">{bus.date}</p>
                   </div>
                   <div className="text-right">
                     <span className="font-bold text-primary-600 text-lg">₱{bus.price}</span>
                   </div>
                </div>
                
                <div className="flex items-center gap-2 my-3 text-sm text-gray-600">
                  <span className="font-medium">{bus.from}</span>
                  <div className="flex-1 h-[1px] bg-gray-300 mx-2 relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-200 p-1 rounded-full">
                      <ArrowRight size={10} />
                    </div>
                  </div>
                  <span className="font-medium">{bus.to}</span>
                </div>

                <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-1 text-xs font-medium text-gray-500">
                     <BusIcon size={14} />
                     {bus.company} • {bus.availableSeats} seats left
                  </div>
                  <Button 
                    variant="primary" 
                    className="!w-auto !py-2 !px-4 text-sm !rounded-lg"
                    onClick={() => navigate(`/seat/${bus.id}`)}
                  >
                    Select
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

// 6. Seat Selection
const SeatSelection = () => {
  const navigate = useNavigate();
  // In real app, use useParams to get bus ID
  // const { id } = useParams(); 
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null);

  // Generate mock seats (1A, 1B, etc.)
  const rows = 6;
  const cols = ['A', 'B', 'C', 'D'];
  const occupied = ['1B', '2B', '4A'];

  const handleConfirm = () => {
    if (selectedSeat) {
      // Pass selection via state or query param
      navigate('/confirm', { state: { seat: selectedSeat } });
    }
  };

  return (
    <Layout>
      <div className="p-6">
        <h2 className="text-xl font-bold mb-2 text-center text-gray-800">Select Your Seat</h2>
        <div className="w-full h-2 bg-gray-200 rounded-full mb-8 relative">
           <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-gray-400 font-bold uppercase tracking-widest">Front</div>
        </div>

        <div className="grid grid-cols-4 gap-4 max-w-[280px] mx-auto mb-8">
           {/* Aisle Spacer logic omitted for simplicity, just a grid */}
           {Array.from({ length: rows }).map((_, r) => (
             cols.map(c => {
               const seatId = `${r + 1}${c}`;
               const isOccupied = occupied.includes(seatId);
               const isSelected = selectedSeat === seatId;
               
               return (
                 <button
                   key={seatId}
                   disabled={isOccupied}
                   onClick={() => setSelectedSeat(seatId)}
                   className={`
                     p-3 rounded-lg text-sm font-bold transition-all relative
                     ${isOccupied ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : ''}
                     ${isSelected ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/40 ring-2 ring-primary-600 ring-offset-2' : ''}
                     ${!isOccupied && !isSelected ? 'bg-white border border-gray-200 text-gray-600 hover:border-primary-400' : ''}
                   `}
                 >
                   {seatId}
                 </button>
               )
             })
           ))}
        </div>

        <div className="flex justify-center gap-6 text-xs text-gray-500 mb-8">
           <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-white border border-gray-200"></div> Available</div>
           <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-gray-200"></div> Occupied</div>
           <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-primary-600"></div> Selected</div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100">
           <div className="flex justify-between items-center mb-4">
              <span className="text-gray-500 text-sm">Selected Seat</span>
              <span className="font-bold text-xl text-gray-800">{selectedSeat || '--'}</span>
           </div>
           <Button disabled={!selectedSeat} onClick={handleConfirm}>
             Confirm Selection
           </Button>
        </div>
      </div>
    </Layout>
  );
};

// 7. Booking Confirmation (Details)
const BookingDetails = () => {
  const navigate = useNavigate();
  const { user, addBooking } = useApp();
  // Mock data for demo
  const locationState = window.history.state?.usr; // Simple workaround for demo
  // In real app useLocation()
  
  // Hardcoded for demo visualization
  const details = {
    route: 'Manila → Baguio',
    date: 'July 15, 2025',
    time: '8:00 AM',
    seat: '3A', // This would come from previous screen
    price: 450,
    fee: 15
  };

  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      // Create Booking Object
      addBooking({
        id: Date.now().toString(),
        busId: '1',
        seatNumber: details.seat,
        passengerName: user?.name || 'Guest',
        bookingDate: new Date().toISOString(),
        status: 'confirmed',
        totalPrice: details.price + details.fee
      });
      setIsProcessing(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <Layout hideNav>
        <div className="p-8 flex flex-col items-center justify-center min-h-[80vh] text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
            <CheckCircle size={40} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Booking Confirmed!</h2>
          <p className="text-gray-500 mb-8">Your ticket has been sent to your email.</p>
          <div className="w-full space-y-3">
             <Button onClick={() => navigate('/bookings')}>View Ticket</Button>
             <Button variant="secondary" onClick={() => navigate('/home')}>Back to Home</Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="p-6">
        <h2 className="text-xl font-bold mb-6 text-center text-gray-800">Booking Summary</h2>
        
        <Card className="mb-6">
          <div className="space-y-4">
            <div className="flex justify-between py-2 border-b border-gray-100">
               <span className="text-gray-500 text-sm">Route</span>
               <span className="font-semibold text-gray-900">{details.route}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
               <span className="text-gray-500 text-sm">Departure</span>
               <span className="font-semibold text-gray-900">{details.date}, {details.time}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
               <span className="text-gray-500 text-sm">Seat</span>
               <span className="font-semibold text-gray-900">{details.seat}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
               <span className="text-gray-500 text-sm">Passenger</span>
               <span className="font-semibold text-gray-900">{user?.name}</span>
            </div>
          </div>
        </Card>

        <Card className="mb-6 bg-primary-50 border-primary-100">
           <div className="flex justify-between mb-2 text-sm text-gray-600">
             <span>Ticket Price</span>
             <span>₱{details.price.toFixed(2)}</span>
           </div>
           <div className="flex justify-between mb-2 text-sm text-gray-600">
             <span>Service Fee</span>
             <span>₱{details.fee.toFixed(2)}</span>
           </div>
           <div className="flex justify-between mt-3 pt-3 border-t border-primary-200 font-bold text-lg text-primary-800">
             <span>Total</span>
             <span>₱{(details.price + details.fee).toFixed(2)}</span>
           </div>
        </Card>

        <Button onClick={handlePayment} isLoading={isProcessing}>
           <CreditCard size={20} />
           Pay & Book
        </Button>
      </div>
    </Layout>
  );
};

// 8. My Bookings
const MyBookings = () => {
  const { bookings, cancelBooking } = useApp();
  const [cancelId, setCancelId] = useState<string | null>(null);

  return (
    <Layout>
      <div className="p-6">
        <h2 className="text-xl font-bold mb-6 text-gray-800">My Bookings</h2>
        
        {bookings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-gray-400">
            <Ticket size={48} className="mb-4 opacity-20" />
            <p>No active bookings found.</p>
          </div>
        ) : (
          <div className="space-y-4">
             {bookings.map(booking => (
               <div key={booking.id} className="relative bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100">
                  <div className={`h-2 w-full ${booking.status === 'confirmed' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className={`inline-block px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide mb-1 ${booking.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {booking.status}
                        </span>
                        <h3 className="font-bold text-gray-900">Bus Trip #{booking.id.slice(-4)}</h3>
                      </div>
                      <div className="text-right">
                         <div className="text-xs text-gray-500">Total Paid</div>
                         <div className="font-bold text-primary-600">₱{booking.totalPrice}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                       <div>
                         <div className="text-gray-400 text-xs">Seat</div>
                         <div className="font-medium">{booking.seatNumber}</div>
                       </div>
                       <div>
                         <div className="text-gray-400 text-xs">Date</div>
                         <div className="font-medium">{new Date(booking.bookingDate).toLocaleDateString()}</div>
                       </div>
                    </div>

                    {booking.status === 'confirmed' && (
                       <div className="pt-4 border-t border-gray-100">
                         {cancelId === booking.id ? (
                           <div className="bg-red-50 p-3 rounded-lg text-center">
                             <p className="text-xs text-red-600 mb-2 font-medium">Are you sure?</p>
                             <div className="flex gap-2">
                               <button onClick={() => setCancelId(null)} className="flex-1 bg-white text-gray-600 text-xs py-1.5 rounded border">No</button>
                               <button onClick={() => { cancelBooking(booking.id); setCancelId(null); }} className="flex-1 bg-red-500 text-white text-xs py-1.5 rounded">Yes, Cancel</button>
                             </div>
                           </div>
                         ) : (
                           <button 
                             onClick={() => setCancelId(booking.id)}
                             className="w-full py-2 text-xs font-semibold text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                           >
                             Cancel Booking
                           </button>
                         )}
                       </div>
                    )}
                  </div>
               </div>
             ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

// --- APP COMPONENT ---

const App = () => {
  return (
    <AppProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/find" element={<FindBus />} />
          <Route path="/buses" element={<BusList />} />
          <Route path="/seat/:id" element={<SeatSelection />} />
          <Route path="/confirm" element={<BookingDetails />} />
          <Route path="/bookings" element={<MyBookings />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </HashRouter>
    </AppProvider>
  );
};

export default App;