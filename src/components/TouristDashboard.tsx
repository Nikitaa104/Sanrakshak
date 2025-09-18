import React, { useState, useEffect } from 'react';
import { Shield, AlertTriangle, Phone, MapPin, Clock, Wifi, WifiOff } from 'lucide-react';

interface TouristDashboardProps {
  onEmergency: () => void;
}

export function TouristDashboard({ onEmergency }: TouristDashboardProps) {
  const [safetyStatus, setSafetyStatus] = useState<'safe' | 'caution' | 'danger'>('safe');
  const [isOnline, setIsOnline] = useState(true);
  const [currentLocation, setCurrentLocation] = useState('Shillong, Meghalaya');
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date());
      // Simulate safety status changes
      const statuses: ('safe' | 'caution' | 'danger')[] = ['safe', 'caution', 'safe', 'safe', 'caution'];
      setSafetyStatus(statuses[Math.floor(Math.random() * statuses.length)]);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = () => {
    switch (safetyStatus) {
      case 'safe': return 'text-green-600 bg-green-100';
      case 'caution': return 'text-yellow-600 bg-yellow-100';
      case 'danger': return 'text-red-600 bg-red-100';
    }
  };

  const getStatusIcon = () => {
    switch (safetyStatus) {
      case 'safe': return <Shield className="h-5 w-5" />;
      case 'caution': return <AlertTriangle className="h-5 w-5" />;
      case 'danger': return <AlertTriangle className="h-5 w-5" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Status Header */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Safety Dashboard</h2>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            {isOnline ? <Wifi className="h-4 w-4 text-green-500" /> : <WifiOff className="h-4 w-4 text-red-500" />}
            <span>{isOnline ? 'Online' : 'Offline Mode'}</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full ${getStatusColor()}`}>
              {getStatusIcon()}
              <span className="font-semibold capitalize">{safetyStatus} Zone</span>
            </div>
            <p className="text-sm text-gray-500 mt-2">Current Safety Status</p>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 text-blue-600">
              <MapPin className="h-5 w-5" />
              <span className="font-semibold">{currentLocation}</span>
            </div>
            <p className="text-sm text-gray-500 mt-2">Current Location</p>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 text-gray-600">
              <Clock className="h-5 w-5" />
              <span className="font-semibold">{lastUpdate.toLocaleTimeString()}</span>
            </div>
            <p className="text-sm text-gray-500 mt-2">Last Updated</p>
          </div>
        </div>
      </div>

      {/* Emergency Button */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Emergency Services</h3>
          <button
            onClick={onEmergency}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            <Phone className="inline-block mr-2 h-6 w-6" />
            EMERGENCY SOS
          </button>
          <p className="text-sm text-gray-500 mt-4">
            Instantly alerts police, hospitals, and emergency contacts
          </p>
        </div>
      </div>

      {/* Safety Metrics */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h4 className="font-semibold text-gray-900 mb-4">AI Risk Analysis</h4>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Crime Risk</span>
              <span className="text-sm font-semibold text-green-600">Low</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Weather Risk</span>
              <span className="text-sm font-semibold text-yellow-600">Medium</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Crowd Density</span>
              <span className="text-sm font-semibold text-green-600">Normal</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h4 className="font-semibold text-gray-900 mb-4">Geo-fence Status</h4>
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm">Within Safe Zone</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm">Tourist Area</span>
            </div>
            <p className="text-xs text-gray-500 mt-3">
              You'll be alerted if entering restricted areas
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h4 className="font-semibold text-gray-900 mb-4">Emergency Contacts</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Police</span>
              <span className="font-semibold">100</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Medical</span>
              <span className="font-semibold">108</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Tourist Helpline</span>
              <span className="font-semibold">1363</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h4 className="font-semibold text-gray-900 mb-4">Recent Safety Alerts</h4>
        <div className="space-y-3">
          <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
            <AlertTriangle className="h-5 w-5 text-yellow-600" />
            <div>
              <p className="text-sm font-medium">Weather Advisory</p>
              <p className="text-xs text-gray-600">Heavy rainfall expected in Cherrapunji area</p>
            </div>
            <span className="text-xs text-gray-500 ml-auto">2h ago</span>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
            <Shield className="h-5 w-5 text-green-600" />
            <div>
              <p className="text-sm font-medium">Safe Zone Entered</p>
              <p className="text-xs text-gray-600">You've entered Shillong safe tourist zone</p>
            </div>
            <span className="text-xs text-gray-500 ml-auto">3h ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}