import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Home, 
  MessageSquare, 
  Tractor, 
  Users, 
  Video, 
  Store, 
  UserPlus, 
  Wheat,
  MessageCircle,
  X
} from 'lucide-react';
import { cn } from '../ui/Button';

export function Sidebar({ isOpen, onClose }) {
  const { isAuthenticated, currentUser } = useAuth();

  const farmerLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: Home },
    { name: 'AI Assistant', path: '/ai-chat', icon: MessageSquare },
    { name: 'Equipment Rental', path: '/equipment', icon: Tractor },
    { name: 'Hire Labor', path: '/labor/farmer', icon: Users },
    { name: 'Social Feed', path: '/social', icon: Video },
    { name: 'Agri Market', path: '/marketplace', icon: Store },
    { name: 'Expert Consult', path: '/experts', icon: UserPlus },
    { name: 'Sell Crops', path: '/crops/farmer', icon: Wheat },
    { name: 'Messages', path: '/messages', icon: MessageCircle },
  ];

  const expertLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: Home },
    { name: 'Consultations', path: '/experts/appointments', icon: UserPlus },
    { name: 'Social Feed', path: '/social', icon: Video },
    { name: 'Messages', path: '/messages', icon: MessageCircle },
  ];

  const dealerLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: Home },
    { name: 'Buy Crops', path: '/crops/dealer', icon: Wheat },
    { name: 'Messages', path: '/messages', icon: MessageCircle },
  ];

  const workerLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: Home },
    { name: 'Find Jobs', path: '/labor/worker', icon: Users },
    { name: 'Messages', path: '/messages', icon: MessageCircle },
  ];

  let links = farmerLinks;
  if (currentUser?.role === 'Expert') links = expertLinks;
  else if (currentUser?.role === 'Dealer') links = dealerLinks;
  else if (currentUser?.role === 'Worker') links = workerLinks;

  if (!isAuthenticated) {
    return null;
  }

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar sidebar */}
      <aside 
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 transform bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out md:static md:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between px-4 border-b border-gray-200 md:hidden">
          <span className="text-xl font-bold font-poppins text-primary-green">Menu</span>
          <button onClick={onClose} className="p-2 text-gray-500 hover:bg-gray-100 rounded-md">
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4 h-[calc(100vh-4rem)] overflow-y-auto">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => {
                  if (window.innerWidth < 768) {
                    onClose();
                  }
                }}
                className={({ isActive }) => cn(
                  "group flex items-center px-3 py-2.5 text-sm font-medium rounded-md font-inter transition-colors",
                  isActive 
                    ? "bg-primary-green/10 text-primary-green" 
                    : "text-gray-700 hover:bg-gray-100 hover:text-earth-brown"
                )}
              >
                <Icon className={cn("mr-3 h-5 w-5 flex-shrink-0", "opacity-70 group-hover:opacity-100")} />
                {link.name}
              </NavLink>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
