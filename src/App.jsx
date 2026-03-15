import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { MainLayout } from './components/layout/MainLayout';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';

import { FarmerDashboard } from './pages/FarmerDashboard';
import { AIChatbotPage } from './pages/AIChatbotPage';
import { EquipmentPage } from './pages/EquipmentPage';
import { LaborHiringPage } from './pages/LaborHiringPage';
import { VideoFeedPage } from './pages/VideoFeedPage';
import { MarketplacePage } from './pages/MarketplacePage';
import { ExpertConsultationPage } from './pages/ExpertConsultationPage';
import { CropDealerPage } from './pages/CropDealerPage';
import { MessagingPage } from './pages/MessagingPage';

// Placeholder for unbuilt pages
const Placeholder = ({ title }) => (
  <div className="flex h-[60vh] flex-col items-center justify-center text-center animate-in fade-in zoom-in">
    <h2 className="text-3xl font-poppins text-primary-green mb-4">{title}</h2>
    <p className="text-gray-500">This module is currently under construction.</p>
  </div>
);

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
};

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" /> : <LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      
      {/* Protected Routes inside MainLayout */}
      <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<FarmerDashboard />} />
        <Route path="/ai-chat" element={<AIChatbotPage />} />
        <Route path="/equipment" element={<EquipmentPage />} />
        <Route path="/labor/farmer" element={<LaborHiringPage />} />
        <Route path="/labor/worker" element={<LaborHiringPage />} />
        <Route path="/social" element={<VideoFeedPage />} />
        <Route path="/marketplace" element={<MarketplacePage />} />
        <Route path="/experts" element={<ExpertConsultationPage />} />
        <Route path="/experts/appointments" element={<ExpertConsultationPage />} />
        <Route path="/crops/farmer" element={<CropDealerPage />} />
        <Route path="/crops/dealer" element={<CropDealerPage />} />
        <Route path="/messages" element={<MessagingPage />} />
        
        {/* Profile / Settings routes */}
        <Route path="/profile" element={<Placeholder title="User Profile" />} />
        <Route path="/settings" element={<Placeholder title="Account Settings" />} />
      </Route>
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
