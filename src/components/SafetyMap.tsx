import React, { useState, useEffect } from 'react';
import { MapPin, AlertTriangle, Shield, Users, Navigation } from 'lucide-react';

export function SafetyMap() {
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [realTimeData, setRealTimeData] = useState({
    tourists: 1247,
    incidents: 3,
    safeZones: 12,
    riskLevel: 'low'
  });

  const safetyZones = [
    {
      id: 'shillong',
      name: 'Shillong',
      type: 'safe',
      tourists: 487,
      riskLevel: 'low',
      description: 'Main city area with high security presence',
      lastUpdate: '5 min ago'
    },
    {
      id: 'cherrapunji',
      name: 'Cherrapunji',
      type: 'caution',
      tourists: 324,
      riskLevel: 'medium',
      description: 'Weather alert active - heavy rainfall expected',
      lastUpdate: '2 min ago'
    },
    {
      id: 'mawlynnong',
      name: 'Mawlynnong',
      type: 'safe',
      tourists: 236,
      riskLevel: 'low',
      description: 'Cleanest village in Asia - well monitored',
      lastUpdate: '8 min ago'
    },
    {
      id: 'umiam',
      name: 'Umiam Lake',
      type: 'caution',
      tourists: 200,
      riskLevel: 'medium',
      description: 'Medical emergency reported - response team deployed',
      lastUpdate: '1 min ago'
    }
  ];

  const getZoneColor = (type: string) => {
    switch (type) {
      case 'safe': return 'bg-green-500';
      case 'caution': return 'bg-yellow-500';
      case 'danger': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getZoneBorderColor = (type: string) => {
    switch (type) {
      case 'safe': return 'border-green-200 bg-green-50';
      case 'caution': return 'border-yellow-200 bg-yellow-50';
      case 'danger': return 'border-red-200 bg-red-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData(prev => ({
        ...prev,
        tourists: prev.tourists + Math.floor(Math.random() * 10) - 5,
        incidents: Math.max(0, prev.incidents + Math.floor(Math.random() * 3) - 1)
      }));
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Map Header */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Live Safety Map</h2>
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">{realTimeData.tourists}</p>
              <p className="text-sm text-gray-600">Active Tourists</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-600">{realTimeData.incidents}</p>
              <p className="text-sm text-gray-600">Active Incidents</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{realTimeData.safeZones}</p>
              <p className="text-sm text-gray-600">Safe Zones</p>
            </div>
          </div>
        </div>

        {/* Map Legend */}
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Safe Zone</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Caution Zone</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-red-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Danger Zone</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 border-2 border-dashed border-blue-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Geo-fence Boundary</span>
          </div>
        </div>
      </div>

      {/* Interactive Map */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">North-Eastern Region Safety Zones</h3>
          
          {/* Simplified Map Visualization */}
          <div className="relative bg-gray-100 rounded-lg p-8 h-96">
            <div className="text-center text-gray-500 mb-4">
              <Navigation className="h-6 w-6 mx-auto mb-2" />
              <p className="text-sm">Interactive Safety Zone Map</p>
            </div>

            {/* Zone Markers */}
            <div className="absolute top-16 left-16">
              <button
                onClick={() => setSelectedZone('shillong')}
                className={`w-8 h-8 rounded-full bg-green-500 border-4 border-white shadow-lg hover:scale-110 transition-transform ${
                  selectedZone === 'shillong' ? 'ring-4 ring-green-200' : ''
                }`}
              />
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold bg-white px-2 py-1 rounded shadow">
                Shillong
              </div>
            </div>

            <div className="absolute top-20 right-20">
              <button
                onClick={() => setSelectedZone('cherrapunji')}
                className={`w-8 h-8 rounded-full bg-yellow-500 border-4 border-white shadow-lg hover:scale-110 transition-transform ${
                  selectedZone === 'cherrapunji' ? 'ring-4 ring-yellow-200' : ''
                }`}
              />
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold bg-white px-2 py-1 rounded shadow">
                Cherrapunji
              </div>
            </div>

            <div className="absolute bottom-16 left-24">
              <button
                onClick={() => setSelectedZone('mawlynnong')}
                className={`w-8 h-8 rounded-full bg-green-500 border-4 border-white shadow-lg hover:scale-110 transition-transform ${
                  selectedZone === 'mawlynnong' ? 'ring-4 ring-green-200' : ''
                }`}
              />
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold bg-white px-2 py-1 rounded shadow">
                Mawlynnong
              </div>
            </div>

            <div className="absolute bottom-20 right-16">
              <button
                onClick={() => setSelectedZone('umiam')}
                className={`w-8 h-8 rounded-full bg-yellow-500 border-4 border-white shadow-lg hover:scale-110 transition-transform ${
                  selectedZone === 'umiam' ? 'ring-4 ring-yellow-200' : ''
                }`}
              />
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold bg-white px-2 py-1 rounded shadow">
                Umiam Lake
              </div>
            </div>

            {/* Geo-fence visualization */}
            <div className="absolute inset-4 border-2 border-dashed border-blue-300 rounded-lg opacity-50"></div>
          </div>
        </div>

        {/* Zone Details Panel */}
        <div className="space-y-6">
          {selectedZone ? (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Zone Details</h3>
              {safetyZones.filter(zone => zone.id === selectedZone).map(zone => (
                <div key={zone.id} className={`border-2 rounded-lg p-4 ${getZoneBorderColor(zone.type)}`}>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-bold text-gray-900">{zone.name}</h4>
                    <div className={`w-3 h-3 rounded-full ${getZoneColor(zone.type)}`}></div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Risk Level:</span>
                      <span className={`font-semibold ${zone.riskLevel === 'low' ? 'text-green-600' : 'text-yellow-600'}`}>
                        {zone.riskLevel.toUpperCase()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tourists:</span>
                      <span className="font-semibold">{zone.tourists}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Last Update:</span>
                      <span className="font-semibold">{zone.lastUpdate}</span>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-gray-700">{zone.description}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Select a Zone</h3>
              <p className="text-gray-600">Click on any zone marker to view detailed information</p>
            </div>
          )}

          {/* All Zones Quick View */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">All Safety Zones</h3>
            <div className="space-y-3">
              {safetyZones.map(zone => (
                <button
                  key={zone.id}
                  onClick={() => setSelectedZone(zone.id)}
                  className={`w-full text-left p-3 rounded-lg border-2 transition-colors hover:bg-gray-50 ${
                    selectedZone === zone.id ? getZoneBorderColor(zone.type) : 'border-gray-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${getZoneColor(zone.type)}`}></div>
                      <span className="font-semibold">{zone.name}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{zone.tourists}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}