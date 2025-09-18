import React, { useState } from 'react';
import { CreditCard, Shield, Check, QrCode, Download, Share } from 'lucide-react';

export function DigitalIdCard() {
  const [isVerified, setIsVerified] = useState(true);

  const touristData = {
    name: 'Rajesh Kumar',
    id: 'TID-2024-NE-001247',
    nationality: 'Indian',
    validUntil: '2024-12-31',
    issueDate: '2024-01-15',
    region: 'North-Eastern India',
    emergencyContact: '+91-9876543210',
    bloodType: 'B+',
    medicalConditions: 'None'
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Digital ID Card */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl shadow-2xl p-8 text-white">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Shield className="h-8 w-8" />
            <div>
              <h2 className="text-xl font-bold">Smart Tourist Digital ID</h2>
              <p className="text-blue-200 text-sm">Blockchain Verified</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-blue-200">Govt. of India</p>
            <p className="text-xs text-blue-300">Ministry of Tourism</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center text-2xl font-bold">
                {touristData.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h3 className="text-2xl font-bold">{touristData.name}</h3>
                <p className="text-blue-200">Tourist ID: {touristData.id}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-blue-200">Nationality</p>
                <p className="font-semibold">{touristData.nationality}</p>
              </div>
              <div>
                <p className="text-blue-200">Blood Type</p>
                <p className="font-semibold">{touristData.bloodType}</p>
              </div>
              <div>
                <p className="text-blue-200">Valid Until</p>
                <p className="font-semibold">{touristData.validUntil}</p>
              </div>
              <div>
                <p className="text-blue-200">Region</p>
                <p className="font-semibold">{touristData.region}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="w-32 h-32 bg-white rounded-lg flex items-center justify-center">
              <QrCode className="h-24 w-24 text-gray-800" />
            </div>
            <p className="text-sm text-blue-200 text-center">
              QR Code for instant verification
            </p>
          </div>
        </div>

        {isVerified && (
          <div className="mt-6 flex items-center justify-center space-x-2 bg-green-500 bg-opacity-20 rounded-lg py-2 px-4">
            <Check className="h-5 w-5 text-green-300" />
            <span className="text-green-300 font-semibold">Blockchain Verified & Secure</span>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap justify-center gap-4">
        <button className="flex items-center space-x-2 bg-white border border-gray-300 hover:bg-gray-50 px-6 py-3 rounded-lg transition-colors">
          <Download className="h-5 w-5 text-gray-600" />
          <span>Download ID</span>
        </button>
        <button className="flex items-center space-x-2 bg-white border border-gray-300 hover:bg-gray-50 px-6 py-3 rounded-lg transition-colors">
          <Share className="h-5 w-5 text-gray-600" />
          <span>Share with Hotel</span>
        </button>
        <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors">
          <CreditCard className="h-5 w-5" />
          <span>Verify Identity</span>
        </button>
      </div>

      {/* Blockchain Features */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Blockchain Security</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <Check className="h-4 w-4 text-green-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Tamper-Proof</p>
                <p className="text-sm text-gray-600">Your ID cannot be forged or duplicated</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Shield className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Privacy Protected</p>
                <p className="text-sm text-gray-600">You control who can access your data</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <Check className="h-4 w-4 text-purple-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Instant Verification</p>
                <p className="text-sm text-gray-600">Hotels and authorities can verify instantly</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Emergency Information</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Emergency Contact</span>
              <span className="font-semibold">{touristData.emergencyContact}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Blood Type</span>
              <span className="font-semibold">{touristData.bloodType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Medical Conditions</span>
              <span className="font-semibold">{touristData.medicalConditions}</span>
            </div>
            <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>Note:</strong> This information is only accessible to emergency services during SOS situations.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Usage Statistics */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">ID Usage History</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
            <div>
              <p className="font-semibold text-gray-900">Hotel Check-in</p>
              <p className="text-sm text-gray-600">Verified at Shillong Crown Hotel</p>
            </div>
            <span className="text-sm text-gray-500">2 hours ago</span>
          </div>
          <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
            <div>
              <p className="font-semibold text-gray-900">Transport Booking</p>
              <p className="text-sm text-gray-600">Bus ticket to Cherrapunji verified</p>
            </div>
            <span className="text-sm text-gray-500">1 day ago</span>
          </div>
          <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
            <div>
              <p className="font-semibold text-gray-900">Attraction Entry</p>
              <p className="text-sm text-gray-600">Umiam Lake entry pass verified</p>
            </div>
            <span className="text-sm text-gray-500">2 days ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}