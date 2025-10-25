'use client';

import { useState, useEffect } from 'react';
import { Plane, ArrowLeft, MapPin, Gift, Calendar, Star, ExternalLink, Info } from 'lucide-react';

export default function EscapesPage() {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState('space-a');

  const spaceABases = [
    {
      name: 'Joint Base Andrews (ADW)',
      location: 'Maryland',
      destinations: ['Europe', 'Middle East', 'Asia'],
      frequency: 'Daily',
      tips: 'High traffic base - arrive early for check-in'
    },
    {
      name: 'Dover Air Force Base (DOV)',
      location: 'Delaware',
      destinations: ['Europe', 'Middle East'],
      frequency: 'Multiple daily',
      tips: 'Major hub for European travel'
    },
    {
      name: 'McGuire AFB (WRI)',
      location: 'New Jersey',
      destinations: ['Europe', 'Middle East'],
      frequency: 'Daily',
      tips: 'Good backup to Andrews'
    },
    {
      name: 'Travis AFB (SUU)',
      location: 'California',
      destinations: ['Asia-Pacific', 'Hawaii'],
      frequency: 'Daily',
      tips: 'West Coast hub for Pacific travel'
    },
    {
      name: 'Hickam AFB (HNL)',
      location: 'Hawaii',
      destinations: ['Mainland US', 'Asia-Pacific'],
      frequency: 'Multiple daily',
      tips: 'Island-hopping opportunities'
    }
  ];

  const veteranPerks = [
    {
      category: 'Travel & Entertainment',
      perks: [
        'National Parks - Free America the Beautiful Annual Pass',
        'Disney World - Military discounts available',
        'Hotels - Special military/veteran rates at major chains',
        'Rental Cars - Military and veteran discounts',
        'Amtrak - 10% off for veterans and active military'
      ]
    },
    {
      category: 'Shopping & Services',
      perks: [
        'Home Depot - 10% military discount',
        'Lowes - 10% everyday military discount',
        'Amazon Prime - Discounted membership for veterans',
        'Cell Phone Plans - Special veteran pricing from major carriers',
        'Auto Insurance - USAA, GEICO military discounts'
      ]
    },
    {
      category: 'Healthcare & Wellness',
      perks: [
        'VA Healthcare System - Comprehensive medical care',
        'Vet Centers - Mental health and readjustment counseling',
        'Disabled American Veterans (DAV) - Free transportation to VA',
        'Operation Homefront - Emergency financial assistance',
        'Team Red White & Blue - Veteran community and fitness'
      ]
    },
    {
      category: 'Education & Career',
      perks: [
        'GI Bill - Education benefits for degree programs',
        'VR&E - Vocational rehabilitation and employment',
        'SCORE Mentorship - Free business mentoring',
        'SBA Programs - Small business loans and support',
        'LinkedIn Premium - Free for veterans'
      ]
    },
    {
      category: 'Financial Services',
      perks: [
        'VA Home Loans - $0 down payment mortgages',
        'Military Saves - Financial education programs',
        'USAA Banking - Full-service military banking',
        'Tax Preparation - Free filing through MilTax/FreeTaxUSA',
        'Investment Accounts - Military-focused financial advisors'
      ]
    }
  ];

  const spaceATips = [
    'Sign up at multiple bases to increase your chances',
    'Travel with minimal luggage - weight restrictions apply',
    'Have backup plans - flights can be cancelled',
    'Bring snacks and entertainment - no meal service',
    'Dress code: business casual or better',
    'Check-in early - first come, first served basis',
    'Consider mid-week travel for better availability',
    'Join Space-A Facebook groups for real-time updates'
  ];

  const disabledVetPerks = [
    {
      title: 'Property Tax Exemptions',
      description: 'Many states offer property tax reductions or exemptions for disabled veterans',
      category: 'Financial'
    },
    {
      title: 'State Park Access',
      description: 'Free or reduced admission to state parks in most states',
      category: 'Recreation'
    },
    {
      title: 'Hunting/Fishing Licenses',
      description: 'Free or discounted hunting and fishing licenses for disabled veterans',
      category: 'Recreation'
    },
    {
      title: 'Vehicle Registration',
      description: 'Reduced vehicle registration fees in many states',
      category: 'Financial'
    },
    {
      title: 'Disabled Parking Placards',
      description: 'Permanent parking placards for mobility impairments',
      category: 'Accessibility'
    },
    {
      title: 'Public Transportation',
      description: 'Reduced or free public transit in many cities',
      category: 'Transportation'
    },
    {
      title: 'Utility Assistance',
      description: 'Reduced utility rates in some locations',
      category: 'Financial'
    },
    {
      title: 'Recreation Centers',
      description: 'Free or reduced access to community recreation facilities',
      category: 'Recreation'
    }
  ];

  useEffect(() => {
    const userData = localStorage.getItem('vetright_user');
    if (userData) {
      setCurrentUser(JSON.parse(userData));
    } else {
      window.location.href = '/';
    }
  }, []);

  if (!currentUser) {
    return <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white font-inter">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 py-6">
        <div className="max-w-6xl mx-auto px-6 flex items-center">
          <button
            onClick={() => window.location.href = '/'}
            className="mr-4 p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div className="flex items-center">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center mr-4">
              <Plane size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Escapes Module</h1>
              <p className="text-gray-300">Space-A travel and veteran perks guide</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Welcome Message */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-2">Welcome, {currentUser.name}</h2>
          <p className="text-gray-300">
            Discover Space-A travel opportunities and explore the many perks and discounts available to veterans and their families.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex mb-8 bg-gray-800 rounded-xl p-2">
          <button
            onClick={() => setActiveTab('space-a')}
            className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'space-a'
                ? 'bg-cyan-500 text-white'
                : 'text-gray-300 hover:text-white hover:bg-gray-700'
            }`}
          >
            <Plane size={20} className="mr-2" />
            Space-A Travel
          </button>
          <button
            onClick={() => setActiveTab('perks')}
            className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'perks'
                ? 'bg-cyan-500 text-white'
                : 'text-gray-300 hover:text-white hover:bg-gray-700'
            }`}
          >
            <Gift size={20} className="mr-2" />
            Veteran Perks
          </button>
          <button
            onClick={() => setActiveTab('disabled')}
            className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'disabled'
                ? 'bg-cyan-500 text-white'
                : 'text-gray-300 hover:text-white hover:bg-gray-700'
            }`}
          >
            <Star size={20} className="mr-2" />
            Disabled Vet Perks
          </button>
        </div>

        {/* Space-A Travel Tab */}
        {activeTab === 'space-a' && (
          <div className="space-y-8">
            {/* Space-A Overview */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center">
                <Plane size={20} className="mr-2 text-cyan-400" />
                What is Space-A Travel?
              </h3>
              <p className="text-gray-300 mb-4">
                Space Available (Space-A) travel allows eligible military members, veterans, and dependents to fly on military aircraft 
                when seats are available after all official passengers are accommodated. It's essentially free air transportation, 
                though you pay a small service charge.
              </p>
              <div className="bg-blue-500 bg-opacity-20 border border-blue-500 rounded-lg p-4">
                <p className="text-blue-300 text-sm">
                  <strong>Eligibility:</strong> Retired military, 100% disabled veterans, and their families. Active duty and their 
                  families on leave or pass orders.
                </p>
              </div>
            </div>

            {/* Major Space-A Bases */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-bold mb-6 flex items-center">
                <MapPin size={20} className="mr-2 text-cyan-400" />
                Major Space-A Departure Bases
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {spaceABases.map((base, index) => (
                  <div key={index} className="bg-gray-700 rounded-lg p-4 border border-gray-600">
                    <h4 className="font-bold text-lg mb-2">{base.name}</h4>
                    <div className="space-y-2 text-sm text-gray-300">
                      <div className="flex items-center">
                        <MapPin size={16} className="mr-2 text-cyan-400" />
                        {base.location}
                      </div>
                      <div className="flex items-center">
                        <Calendar size={16} className="mr-2 text-cyan-400" />
                        Frequency: {base.frequency}
                      </div>
                      <div>
                        <strong>Destinations:</strong> {base.destinations.join(', ')}
                      </div>
                      <div className="bg-yellow-500 bg-opacity-20 border-l-4 border-yellow-500 pl-3 py-1">
                        <strong>Tip:</strong> {base.tips}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Space-A Tips */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center">
                <Info size={20} className="mr-2 text-cyan-400" />
                Essential Space-A Tips
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {spaceATips.map((tip, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2 mr-3 flex-shrink-0"></div>
                    <p className="text-gray-300 text-sm">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Veteran Perks Tab */}
        {activeTab === 'perks' && (
          <div className="space-y-8">
            {veteranPerks.map((section, index) => (
              <div key={index} className="bg-gray-800 rounded-xl p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center">
                  <Gift size={20} className="mr-2 text-cyan-400" />
                  {section.category}
                </h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {section.perks.map((perk, perkIndex) => (
                    <div key={perkIndex} className="bg-gray-700 rounded-lg p-4 border border-gray-600">
                      <div className="flex items-start">
                        <div className="w-2 h-2 rounded-full bg-green-400 mt-2 mr-3 flex-shrink-0"></div>
                        <p className="text-gray-300 text-sm">{perk}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Important Note */}
            <div className="bg-yellow-500 bg-opacity-20 border border-yellow-500 rounded-xl p-6">
              <h3 className="text-lg font-bold mb-2 text-yellow-300">Important Notes</h3>
              <ul className="text-yellow-300 text-sm space-y-2">
                <li>• Always verify current eligibility requirements before using benefits</li>
                <li>• Some perks may require proof of military service (DD-214, VA card, etc.)</li>
                <li>• Benefits and discounts change frequently - check official websites</li>
                <li>• Many retailers offer unpublished military discounts - just ask!</li>
              </ul>
            </div>
          </div>
        )}

        {/* Disabled Veteran Perks Tab */}
        {activeTab === 'disabled' && (
          <div className="space-y-8">
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center">
                <Star size={20} className="mr-2 text-cyan-400" />
                Disabled Veteran Benefits Overview
              </h3>
              <p className="text-gray-300 mb-4">
                Veterans with service-connected disabilities may be eligible for additional benefits and perks beyond standard 
                veteran benefits. These vary significantly by state and local jurisdiction.
              </p>
              <div className="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-4">
                <p className="text-red-300 text-sm">
                  <strong>Important:</strong> Eligibility typically requires a service-connected disability rating from the VA. 
                  Check with your local VA office or state veterans affairs department for specific requirements.
                </p>
              </div>
            </div>

            {/* Disabled Veteran Specific Perks */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-bold mb-6 flex items-center">
                <Star size={20} className="mr-2 text-cyan-400" />
                State and Local Benefits for Disabled Veterans
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {disabledVetPerks.map((perk, index) => (
                  <div key={index} className="bg-gray-700 rounded-lg p-4 border border-gray-600">
                    <div className="flex items-center mb-2">
                      <Star size={16} className="mr-2 text-yellow-400" />
                      <span className="text-xs bg-cyan-500 bg-opacity-20 text-cyan-300 px-2 py-1 rounded">
                        {perk.category}
                      </span>
                    </div>
                    <h4 className="font-bold mb-2">{perk.title}</h4>
                    <p className="text-gray-300 text-sm">{perk.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Rating-Specific Benefits */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-bold mb-4">Benefits by Disability Rating</h3>
              <div className="space-y-4">
                <div className="bg-gray-700 rounded-lg p-4">
                  <h4 className="font-bold text-green-400 mb-2">100% Disabled Veterans</h4>
                  <ul className="text-gray-300 text-sm space-y-1">
                    <li>• Space-A travel eligibility</li>
                    <li>• Property tax exemptions (varies by state)</li>
                    <li>• Free national park access</li>
                    <li>• Potential state income tax exemption</li>
                    <li>• Priority access to VA services</li>
                  </ul>
                </div>
                
                <div className="bg-gray-700 rounded-lg p-4">
                  <h4 className="font-bold text-blue-400 mb-2">50%+ Disabled Veterans</h4>
                  <ul className="text-gray-300 text-sm space-y-1">
                    <li>• Reduced property taxes (many states)</li>
                    <li>• Free hunting/fishing licenses (most states)</li>
                    <li>• Disabled parking placard eligibility</li>
                    <li>• State park fee waivers</li>
                  </ul>
                </div>

                <div className="bg-gray-700 rounded-lg p-4">
                  <h4 className="font-bold text-purple-400 mb-2">30%+ Disabled Veterans</h4>
                  <ul className="text-gray-300 text-sm space-y-1">
                    <li>• Partial property tax reductions (some states)</li>
                    <li>• Reduced vehicle registration fees</li>
                    <li>• Access to disabled veteran license plates</li>
                    <li>• Some recreational discounts</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Resources */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-bold mb-4">Key Resources</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-700 rounded-lg p-4">
                  <h4 className="font-bold mb-2">Federal Resources</h4>
                  <ul className="text-gray-300 text-sm space-y-1">
                    <li>• VA.gov - Official VA website</li>
                    <li>• eBenefits.va.gov - Online benefits portal</li>
                    <li>• Military.com - Comprehensive benefits database</li>
                    <li>• VetsFirst.org - Disabled veteran advocacy</li>
                  </ul>
                </div>
                <div className="bg-gray-700 rounded-lg p-4">
                  <h4 className="font-bold mb-2">State Resources</h4>
                  <ul className="text-gray-300 text-sm space-y-1">
                    <li>• State Veterans Affairs Departments</li>
                    <li>• County Veterans Service Officers</li>
                    <li>• State disability services offices</li>
                    <li>• Local veteran service organizations</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 border-t border-gray-700 py-6 mt-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-gray-300 text-sm">
            Flat-fee ad placements. No fee-splitting. RESPA/CROA/HIPAA compliant.
          </p>
        </div>
      </footer>
    </div>
  );
}