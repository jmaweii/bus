import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Search, Ticket, User, LogOut } from 'lucide-react';
import { useApp } from '../store';

interface LayoutProps {
  children: React.ReactNode;
  hideNav?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, hideNav = false }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useApp();

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center">
      {/* Mobile-first container constraint */}
      <div className="w-full max-w-md bg-white min-h-screen shadow-2xl relative flex flex-col">
        
        {/* Header - Desktop/Tablet only, hidden on small mobile unless needed */}
        {!hideNav && (
            <div className="bg-primary-600 p-4 text-white flex justify-between items-center sticky top-0 z-10 shadow-md">
                <div className="flex items-center gap-2">
                    <div className="bg-white p-1 rounded-full text-primary-600">
                         {/* Simple Bus Icon SVG */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/></svg>
                    </div>
                    <h1 className="font-bold text-lg tracking-wide">BusGo</h1>
                </div>
                {user && (
                    <button onClick={handleLogout} className="text-primary-100 hover:text-white">
                        <LogOut size={20} />
                    </button>
                )}
            </div>
        )}

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto pb-24">
            {children}
        </div>

        {/* Bottom Navigation Bar */}
        {!hideNav && user && (
          <div className="absolute bottom-0 left-0 w-full bg-white border-t border-gray-100 flex justify-around py-3 pb-5 z-20 shadow-[0_-5px_10px_rgba(0,0,0,0.02)]">
            <NavItem 
              icon={<Home size={24} />} 
              label="Home" 
              active={isActive('/home')} 
              onClick={() => navigate('/home')} 
            />
            <NavItem 
              icon={<Search size={24} />} 
              label="Find" 
              active={isActive('/find')} 
              onClick={() => navigate('/find')} 
            />
            <NavItem 
              icon={<Ticket size={24} />} 
              label="Bookings" 
              active={isActive('/bookings')} 
              onClick={() => navigate('/bookings')} 
            />
          </div>
        )}
      </div>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-all duration-200 ${active ? 'text-primary-600 scale-105' : 'text-gray-400 hover:text-gray-600'}`}
  >
    {icon}
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);
