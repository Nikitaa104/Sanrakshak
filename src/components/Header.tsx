import React from 'react';
import { Shield, MapPin, CreditCard, BarChart3, LogOut, Menu } from 'lucide-react';

interface HeaderProps {
  isLoggedIn: boolean;
  userType: 'tourist' | 'authority';
  currentView: string;
  onNavigate: (view: 'tourist' | 'authority' | 'digitalId' | 'map') => void;
  onLogout: () => void;
}

export function Header({ isLoggedIn, userType, currentView, onNavigate, onLogout }: HeaderProps) {
  return (
    <header className="bg-white shadow-lg border-b-2 border-blue-100">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Smart Tourist Safety</h1>
                <p className="text-sm text-gray-600">AI-Powered Protection System</p>
              </div>
            </div>
          </div>

          {isLoggedIn && (
            <nav className="hidden md:flex items-center space-x-6">
              <button
                onClick={() => onNavigate(userType)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  currentView === userType 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-blue-600 hover:bg-gray-100'
                }`}
              >
                {userType === 'tourist' ? <Shield className="h-4 w-4" /> : <BarChart3 className="h-4 w-4" />}
                <span>{userType === 'tourist' ? 'Dashboard' : 'Control Center'}</span>
              </button>

              <button
                onClick={() => onNavigate('map')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  currentView === 'map' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-blue-600 hover:bg-gray-100'
                }`}
              >
                <MapPin className="h-4 w-4" />
                <span>Safety Map</span>
              </button>

              {userType === 'tourist' && (
                <button
                  onClick={() => onNavigate('digitalId')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    currentView === 'digitalId' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-gray-600 hover:text-blue-600 hover:bg-gray-100'
                  }`}
                >
                  <CreditCard className="h-4 w-4" />
                  <span>Digital ID</span>
                </button>
              )}

              <button
                onClick={onLogout}
                className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </nav>
          )}

          {isLoggedIn && (
            <button className="md:hidden p-2 text-gray-600 hover:text-blue-600 hover:bg-gray-100 rounded-lg">
              <Menu className="h-6 w-6" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}