import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { TouristDashboard } from './components/TouristDashboard';
import { AuthorityDashboard } from './components/AuthorityDashboard';
import { DigitalIdCard } from './components/DigitalIdCard';
import { SafetyMap } from './components/SafetyMap';
import { EmergencyPanel } from './components/EmergencyPanel';
import { LoginForm } from './components/LoginForm';

function App() {
  const [currentView, setCurrentView] = useState<'login' | 'tourist' | 'authority' | 'digitalId' | 'map'>('login');
  const [userType, setUserType] = useState<'tourist' | 'authority'>('tourist');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [emergencyActive, setEmergencyActive] = useState(false);

  const handleLogin = (type: 'tourist' | 'authority') => {
    setUserType(type);
    setIsLoggedIn(true);
    setCurrentView(type);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView('login');
    setEmergencyActive(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header 
        isLoggedIn={isLoggedIn}
        userType={userType}
        currentView={currentView}
        onNavigate={setCurrentView}
        onLogout={handleLogout}
      />
      
      <main className="container mx-auto px-4 py-6">
        {!isLoggedIn && (
          <LoginForm onLogin={handleLogin} />
        )}
        
        {isLoggedIn && currentView === 'tourist' && (
          <TouristDashboard onEmergency={() => setEmergencyActive(true)} />
        )}
        
        {isLoggedIn && currentView === 'authority' && (
          <AuthorityDashboard />
        )}
        
        {isLoggedIn && currentView === 'digitalId' && (
          <DigitalIdCard />
        )}
        
        {isLoggedIn && currentView === 'map' && (
          <SafetyMap />
        )}
      </main>

      {emergencyActive && (
        <EmergencyPanel 
          onClose={() => setEmergencyActive(false)}
          onEmergencySent={() => {
            setEmergencyActive(false);
            // Handle emergency sent logic
          }}
        />
      )}
    </div>
  );
}

export default App;