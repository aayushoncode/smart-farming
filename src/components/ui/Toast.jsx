import React from 'react';
import { useNotification } from '../../context/NotificationContext';
import { X, CheckCircle, AlertCircle } from 'lucide-react';

export function ToastContainer() {
  const { toasts, removeToast } = useNotification();

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map(toast => (
        <div 
          key={toast.id}
          className={`flex items-center gap-3 w-80 rounded-lg p-4 shadow-lg animate-in slide-in-from-right-8 fade-in 
            ${toast.type === 'success' ? 'bg-green-50 text-primary-green border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}
          `}
        >
          {toast.type === 'success' ? <CheckCircle className="w-5 h-5 flex-shrink-0" /> : <AlertCircle className="w-5 h-5 flex-shrink-0" />}
          <p className="font-medium text-sm flex-1">{toast.message}</p>
          <button onClick={() => removeToast(toast.id)} className="p-1 hover:bg-black/5 rounded-full transition-colors flex-shrink-0">
            <X className="w-4 h-4 opacity-70" />
          </button>
        </div>
      ))}
    </div>
  );
}
