import React, { useState } from 'react';
import { BarChart3, AlertTriangle, Users, MapPin, Phone, Clock, TrendingUp } from 'lucide-react';

export function AuthorityDashboard() {
  const [activeIncidents, setActiveIncidents] = useState(3);
  const [totalTourists, setTotalTourists] = useState(1247);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Tourists</p>
              <p className="text-2xl font-bold text-gray-900">{totalTourists.toLocaleString()}</p>
            </div>
            <Users className="h-8 w-8 text-blue-600" />
          </div>
          <div className="mt-2 flex items-center text-sm text-green-600">
            <TrendingUp className="h-4 w-4 mr-1" />
            <span>+12% from last week</span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Incidents</p>
              <p className="text-2xl font-bold text-gray-900">{activeIncidents}</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-orange-600" />
          </div>
          <div className="mt-2 text-sm text-gray-500">
            <span>2 resolved today</span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Response Time</p>
              <p className="text-2xl font-bold text-gray-900">4.2 min</p>
            </div>
            <Clock className="h-8 w-8 text-green-600" />
          </div>
          <div className="mt-2 text-sm text-green-600">
            <span>-30s from yesterday</span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Safety Score</p>
              <p className="text-2xl font-bold text-gray-900">8.7/10</p>
            </div>
            <BarChart3 className="h-8 w-8 text-purple-600" />
          </div>
          <div className="mt-2 text-sm text-green-600">
            <span>Above regional average</span>
          </div>
        </div>
      </div>

      {/* Active Incidents */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Active Incidents</h3>
          <div className="space-y-4">
            <div className="border-l-4 border-red-500 pl-4 py-2">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-gray-900">Medical Emergency</h4>
                <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs">High Priority</span>
              </div>
              <p className="text-sm text-gray-600">Tourist injured near Umiam Lake</p>
              <p className="text-xs text-gray-500">Response team dispatched - ETA 6 mins</p>
            </div>

            <div className="border-l-4 border-yellow-500 pl-4 py-2">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-gray-900">Weather Alert</h4>
                <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs">Medium</span>
              </div>
              <p className="text-sm text-gray-600">Flash flood warning - Cherrapunji</p>
              <p className="text-xs text-gray-500">47 tourists in affected area notified</p>
            </div>

            <div className="border-l-4 border-orange-500 pl-4 py-2">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-gray-900">Lost Tourist</h4>
                <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs">Medium</span>
              </div>
              <p className="text-sm text-gray-600">Tourist missing in Mawlynnong village</p>
              <p className="text-xs text-gray-500">Last GPS location 2 hours ago</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Tourist Distribution</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-green-600" />
                <div>
                  <p className="font-semibold text-gray-900">Shillong</p>
                  <p className="text-sm text-gray-600">Safe Zone</p>
                </div>
              </div>
              <span className="font-bold text-green-600">487 tourists</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-semibold text-gray-900">Cherrapunji</p>
                  <p className="text-sm text-gray-600">Monitored Zone</p>
                </div>
              </div>
              <span className="font-bold text-blue-600">324 tourists</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-purple-600" />
                <div>
                  <p className="font-semibold text-gray-900">Mawlynnong</p>
                  <p className="text-sm text-gray-600">Popular Destination</p>
                </div>
              </div>
              <span className="font-bold text-purple-600">236 tourists</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-yellow-600" />
                <div>
                  <p className="font-semibold text-gray-900">Umiam Lake</p>
                  <p className="text-sm text-gray-600">Caution Zone</p>
                </div>
              </div>
              <span className="font-bold text-yellow-600">200 tourists</span>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Response Teams */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Emergency Response Teams</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-gray-900">Medical Team Alpha</h4>
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            </div>
            <p className="text-sm text-gray-600 mb-2">Stationed at Shillong General Hospital</p>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Status:</span>
              <span className="text-green-600 font-semibold">Available</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Response Time:</span>
              <span className="font-semibold">3.5 mins</span>
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-gray-900">Police Unit Bravo</h4>
              <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
            </div>
            <p className="text-sm text-gray-600 mb-2">Patrolling Cherrapunji area</p>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Status:</span>
              <span className="text-yellow-600 font-semibold">On Duty</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Response Time:</span>
              <span className="font-semibold">5.2 mins</span>
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-gray-900">Rescue Team Charlie</h4>
              <span className="w-3 h-3 bg-red-500 rounded-full"></span>
            </div>
            <p className="text-sm text-gray-600 mb-2">Responding to Umiam Lake incident</p>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Status:</span>
              <span className="text-red-600 font-semibold">Deployed</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">ETA:</span>
              <span className="font-semibold">6 mins</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}