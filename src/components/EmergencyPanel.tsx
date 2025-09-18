import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Users, Clock, X, CheckCircle } from 'lucide-react';

interface EmergencyPanelProps {
  onClose: () => void;
  onEmergencySent: () => void;
}

export function EmergencyPanel({ onClose, onEmergencySent }: EmergencyPanelProps) {
  const [countdown, setCountdown] = useState(10);
  const [isActive, setIsActive] = useState(false);
  const [emergencySent, setEmergencySent] = useState(false);

  useEffect(() => {
    if (isActive && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (isActive && countdown === 0) {
      setEmergencySent(true);
      setTimeout(() => onEmergencySent(), 2000);
    }
  }, [countdown, isActive, onEmergencySent]);

  const handleActivateEmergency = () => {
    setIsActive(true);
  };

  const handleCancel = () => {
    setIsActive(false);
    setCountdown(10);
    onClose();
  };

  if (emergencySent) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-md w-full p-8 text-center">
          <div className="mb-6">
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Emergency Alert Sent!</h2>
            <p className="text-gray-600">
              Your emergency alert has been sent to all relevant authorities and your emergency contacts.
            </p>
          </div>
          
          <div className="space-y-3 mb-6">
            <div className="flex items-center justify-between bg-green-50 p-3 rounded-lg">
              <span className="text-sm text-gray-600">Police (100)</span>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </div>
            <div className="flex items-center justify-between bg-green-50 p-3 rounded-lg">
              <span className="text-sm text-gray-600">Medical (108)</span>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </div>
            <div className="flex items-center justify-between bg-green-50 p-3 rounded-lg">
              <span className="text-sm text-gray-600">Emergency Contacts</span>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </div>
          </div>
          
          <p className="text-sm text-gray-500">
            Help is on the way. Stay safe and follow safety protocols.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full">
        {/* Header */}
        <div className="bg-red-600 text-white p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Phone className="h-8 w-8" />
              <div>
                <h2 className="text-xl font-bold">Emergency SOS</h2>
                <p className="text-red-100 text-sm">Multi-recipient alert system</p>
              </div>
            </div>
            <button onClick={handleCancel} className="text-red-100 hover:text-white">
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {!isActive ? (
            <div className="space-y-6">
              <div className="text-center">
                <div className="bg-red-100 rounded-full p-4 w-fit mx-auto mb-4">
                  <Phone className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Activate Emergency Alert?
                </h3>
                <p className="text-gray-600 text-sm">
                  This will immediately notify police, medical services, and your emergency contacts with your location.
                </p>
              </div>

              {/* Current Location */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-semibold text-gray-900">Current Location</p>
                    <p className="text-sm text-gray-600">Shillong, Meghalaya</p>
                    <p className="text-xs text-gray-500">GPS: 25.5788° N, 91.8933° E</p>
                  </div>
                </div>
              </div>

              {/* Recipients */}
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900">Alert Recipients:</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-3 p-2 bg-blue-50 rounded">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span>Police Emergency (100)</span>
                  </div>
                  <div className="flex items-center space-x-3 p-2 bg-green-50 rounded">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    <span>Medical Emergency (108)</span>
                  </div>
                  <div className="flex items-center space-x-3 p-2 bg-purple-50 rounded">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                    <span>Emergency Contacts (2)</span>
                  </div>
                  <div className="flex items-center space-x-3 p-2 bg-orange-50 rounded">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span>Tourist Helpline (1363)</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleCancel}
                  className="px-4 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleActivateEmergency}
                  className="px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold"
                >
                  ACTIVATE SOS
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center space-y-6">
              <div className="relative">
                <div className="w-32 h-32 mx-auto bg-red-100 rounded-full flex items-center justify-center">
                  <span className="text-4xl font-bold text-red-600">{countdown}</span>
                </div>
                <div className="absolute inset-0 border-4 border-red-600 rounded-full animate-pulse"></div>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Activating Emergency Alert
                </h3>
                <p className="text-gray-600">
                  Emergency services will be notified in {countdown} seconds
                </p>
              </div>

              <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                <Clock className="h-4 w-4" />
                <span>Sending GPS coordinates and emergency details</span>
              </div>

              <button
                onClick={handleCancel}
                className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel Emergency
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}