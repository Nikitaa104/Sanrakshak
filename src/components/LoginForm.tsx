import React, { useState } from 'react';
import { Shield, Users, User } from 'lucide-react';

interface LoginFormProps {
  onLogin: (type: 'tourist' | 'authority') => void;
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [selectedType, setSelectedType] = useState<'tourist' | 'authority' | null>(null);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-blue-600 rounded-full">
            <Shield className="h-12 w-12 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Smart Tourist Safety System
        </h1>
        <p className="text-xl text-gray-600 mb-6 max-w-3xl mx-auto">
          AI-Powered safety monitoring with geo-fencing, blockchain digital ID, and emergency response 
          for the North-Eastern Region of India
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
          <span className="flex items-center bg-white px-4 py-2 rounded-full shadow-md">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            Real-time AI Risk Analysis
          </span>
          <span className="flex items-center bg-white px-4 py-2 rounded-full shadow-md">
            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
            Geo-fencing Protection
          </span>
          <span className="flex items-center bg-white px-4 py-2 rounded-full shadow-md">
            <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
            Blockchain Digital ID
          </span>
        </div>
      </div>

      {/* Login Options */}
      <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
        <div 
          className={`bg-white rounded-xl shadow-lg p-8 cursor-pointer transition-all hover:shadow-xl border-2 ${
            selectedType === 'tourist' ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200'
          }`}
          onClick={() => setSelectedType('tourist')}
        >
          <div className="text-center">
            <div className="mx-auto mb-4 p-3 bg-blue-100 rounded-full w-fit">
              <User className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Tourist Access</h3>
            <p className="text-gray-600 mb-6">
              Access your safety dashboard, digital ID, and emergency services
            </p>
            <ul className="text-sm text-gray-500 space-y-2 text-left">
              <li>• Real-time safety alerts</li>
              <li>• Emergency SOS system</li>
              <li>• Digital tourist ID</li>
              <li>• Safety zone monitoring</li>
            </ul>
          </div>
        </div>

        <div 
          className={`bg-white rounded-xl shadow-lg p-8 cursor-pointer transition-all hover:shadow-xl border-2 ${
            selectedType === 'authority' ? 'border-green-500 ring-2 ring-green-200' : 'border-gray-200'
          }`}
          onClick={() => setSelectedType('authority')}
        >
          <div className="text-center">
            <div className="mx-auto mb-4 p-3 bg-green-100 rounded-full w-fit">
              <Users className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Authority Access</h3>
            <p className="text-gray-600 mb-6">
              Monitor tourist safety, manage incidents, and coordinate responses
            </p>
            <ul className="text-sm text-gray-500 space-y-2 text-left">
              <li>• Incident management</li>
              <li>• Safety analytics</li>
              <li>• Emergency coordination</li>
              <li>• Tourist monitoring</li>
            </ul>
          </div>
        </div>
      </div>

      {selectedType && (
        <div className="text-center mt-8">
          <button
            onClick={() => onLogin(selectedType)}
            className={`px-8 py-3 rounded-lg text-white font-semibold transition-colors ${
              selectedType === 'tourist' 
                ? 'bg-blue-600 hover:bg-blue-700' 
                : 'bg-green-600 hover:bg-green-700'
            }`}
          >
            Continue as {selectedType === 'tourist' ? 'Tourist' : 'Authority'}
          </button>
        </div>
      )}
    </div>
  );
}