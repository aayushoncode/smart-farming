import React, { createContext, useContext, useState } from 'react';

const NotificationContext = createContext();

export const useNotification = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Your equipment rental is confirmed.', read: false, time: '1 hour ago' },
    { id: 2, text: 'New application for labor job.', read: false, time: '3 hours ago' },
    { id: 3, text: 'AgriCorp Dealership accepted your crop offer.', read: true, time: '1 day ago' },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markAsRead = (id) => {
     setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const addNotification = (text) => {
    const newNotif = {
      id: Date.now(),
      text,
      read: false,
      time: 'Just now'
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Toast implementation
  const [toasts, setToasts] = useState([]);
  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 3000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const value = {
    notifications,
    unreadCount,
    markAllAsRead,
    markAsRead,
    addNotification,
    toasts,
    addToast,
    removeToast
  };

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
};
