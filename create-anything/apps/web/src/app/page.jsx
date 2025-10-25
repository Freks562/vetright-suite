'use client';

import { useState, useEffect } from 'react';
import { 
  Phone, 
  Home, 
  Building2, 
  Scale, 
  Briefcase, 
  Plane,
  User,
  Mail,
  Shield,
  CreditCard
} from 'lucide-react';

export default function HomePage() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    serviceStatus: '',
    hipaaConsent: false,
    creditConsent: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const modules = [
    {
      id: 'telemarketer',
      title: 'Telemarketer',
      icon: Phone,
      description: 'Generate compliant call scripts for veteran outreach',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'realestate',
      title: 'Real Estate',
      icon: Home,
      description: 'VA loan readiness checklist and email templates',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'bank',
      title: 'Banking',
      icon: Building2,
      description: 'Budget tools and DIY credit hygiene guidance',
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'legal',
      title: 'Legal Triage',
      icon: Scale,
      description: 'Legal issue assessment and evidence checklists',
      color: 'from-red-500 to-red-600'
    },
    {
      id: 'business',
      title: 'SAM.GOV',
      icon: Briefcase,
      description: 'Small business registration and capability statements',
      color: 'from-orange-500 to-orange-600'
    },
    {
      id: 'escapes',
      title: 'Escapes',
      icon: Plane,
      description: 'Space-A travel and veteran perks information',
      color: 'from-cyan-500 to-cyan-600'
    }
  ];

  useEffect(() => {
    // Check if user has completed onboarding
    const userData = localStorage.getItem('vetright_user');
    if (userData) {
      setCurrentUser(JSON.parse(userData));
    }
  }, []);

  const handleOnboardingSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create user');
      }

      const userData = await response.json();
      setCurrentUser(userData);
      localStorage.setItem('vetright_user', JSON.stringify(userData));
      setShowOnboarding(false);
      setFormData({
        name: '',
        email: '',
        serviceStatus: '',
        hipaaConsent: false,
        creditConsent: false
      });
    } catch (err) {
      console.error('Onboarding error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleModuleClick = (moduleId) => {
    if (!currentUser) {
      setShowOnboarding(true);
      return;
    }
    
    // Navigate to module
    window.location.href = `/${moduleId}`;
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-inter">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 py-6">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-3xl font-bold text-center">
            <span className="text-green-400">JamalAI</span> VetRight Suite
          </h1>
          <p className="text-gray-300 text-center mt-2">
            AI-Powered Veteran Services Platform
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {!currentUser && (
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold mb-4">Welcome, Veteran</h2>
            <p className="text-gray-300 mb-6">
              Access comprehensive AI-powered tools designed specifically for veterans and their families.
            </p>
            <button
              onClick={() => setShowOnboarding(true)}
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-medium transition-colors"
            >
              Get Started
            </button>
          </div>
        )}

        {currentUser && (
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold mb-2">Welcome back, {currentUser.name}</h2>
            <p className="text-gray-300">Choose a module to get started</p>
          </div>
        )}

        {/* Module Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {modules.map((module) => {
            const IconComponent = module.icon;
            return (
              <div
                key={module.id}
                onClick={() => handleModuleClick(module.id)}
                className="bg-gray-800 rounded-xl p-6 cursor-pointer transform hover:scale-105 transition-all duration-200 hover:shadow-xl border border-gray-700 hover:border-green-400"
              >
                <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${module.color} flex items-center justify-center mb-4`}>
                  <IconComponent size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{module.title}</h3>
                <p className="text-gray-300 text-sm">{module.description}</p>
              </div>
            );
          })}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 border-t border-gray-700 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gray-300 text-sm">
            Flat-fee ad placements. No fee-splitting. RESPA/CROA/HIPAA compliant.
          </p>
        </div>
      </footer>

      {/* Onboarding Modal */}
      {showOnboarding && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-6 z-50">
          <div className="bg-gray-800 rounded-xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold mb-6 text-center">Complete Your Profile</h2>
            
            {error && (
              <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-300 px-4 py-3 rounded-lg mb-4">
                {error}
              </div>
            )}

            <form onSubmit={handleOnboardingSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  <User size={16} className="inline mr-2" />
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-green-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  <Mail size={16} className="inline mr-2" />
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-green-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Service Status</label>
                <select
                  value={formData.serviceStatus}
                  onChange={(e) => setFormData({ ...formData, serviceStatus: e.target.value })}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-green-400"
                >
                  <option value="">Select Status</option>
                  <option value="active">Active Duty</option>
                  <option value="veteran">Veteran</option>
                  <option value="guard">National Guard</option>
                  <option value="reserves">Reserves</option>
                  <option value="spouse">Military Spouse</option>
                  <option value="dependent">Dependent</option>
                </select>
              </div>

              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.hipaaConsent}
                    onChange={(e) => setFormData({ ...formData, hipaaConsent: e.target.checked })}
                    className="mr-3 w-4 h-4 text-green-400 bg-gray-700 border-gray-600 rounded focus:ring-green-400"
                  />
                  <span className="text-sm flex items-center">
                    <Shield size={16} className="mr-2 text-green-400" />
                    I consent to HIPAA-compliant health information handling
                  </span>
                </label>

                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.creditConsent}
                    onChange={(e) => setFormData({ ...formData, creditConsent: e.target.checked })}
                    className="mr-3 w-4 h-4 text-green-400 bg-gray-700 border-gray-600 rounded focus:ring-green-400"
                  />
                  <span className="text-sm flex items-center">
                    <CreditCard size={16} className="mr-2 text-green-400" />
                    I consent to credit-related information processing
                  </span>
                </label>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowOnboarding(false)}
                  className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition-colors"
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg font-medium transition-colors disabled:opacity-50"
                >
                  {loading ? 'Creating...' : 'Complete Setup'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}