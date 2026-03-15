import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { Bell, Menu, User, Settings, LogOut, Sprout } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export function Navbar({ toggleSidebar }) {
  const { currentUser, logout, isAuthenticated } = useAuth();
  const { unreadCount } = useNotification();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const location = useLocation();

  const isLandingPage = location.pathname === '/';

  return (
    <nav className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-gray-200 bg-white px-4 shadow-sm md:px-6">
      <div className="flex items-center gap-4">
        {!isLandingPage && (
          <button 
            onClick={toggleSidebar}
            className="rounded-md p-2 text-gray-500 hover:bg-gray-100 hover:text-earth-brown md:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        )}
        <Link 
          to="/" 
          className="flex items-center gap-2 text-primary-green hover:opacity-90"
        >
          <Sprout className="h-8 w-8" />
          <span className="hidden text-xl font-bold font-poppins sm:block">
            SmartFarming
          </span>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        {isAuthenticated ? (
          <>
            <button className="relative rounded-full p-2 text-gray-500 hover:bg-gray-100 transition-colors">
              <Bell className="h-6 w-6" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
                  {unreadCount}
                </span>
              )}
            </button>

            <div className="relative">
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 rounded-full p-1 hover:bg-gray-100 transition-colors"
              >
                <img 
                  src={currentUser?.avatar || 'https://i.pravatar.cc/150'} 
                  alt="Profile" 
                  className="h-8 w-8 rounded-full border border-gray-200 object-cover"
                />
                <div className="hidden text-left md:block">
                  <p className="text-sm font-medium text-earth-brown leading-none">{currentUser?.name}</p>
                  <p className="text-xs text-gray-500 mt-1">{currentUser?.role}</p>
                </div>
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 font-inter">
                  <Link to="/profile" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setIsProfileOpen(false)}>
                    <User className="w-4 h-4" /> Profile
                  </Link>
                  <Link to="/settings" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setIsProfileOpen(false)}>
                    <Settings className="w-4 h-4" /> Settings
                  </Link>
                  <button 
                    onClick={() => { logout(); setIsProfileOpen(false); }}
                    className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex gap-2">
            <Link to="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link to="/register">
              <Button variant="primary">Register</Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
