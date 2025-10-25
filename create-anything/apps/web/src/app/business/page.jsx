'use client';

import { useState, useEffect } from 'react';
import { Briefcase, ArrowLeft, CheckCircle, Circle, FileText, Building, Copy, Check } from 'lucide-react';

export default function BusinessPage() {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState('registration');
  const [registrationChecklist, setRegistrationChecklist] = useState({});
  const [capabilityData, setCapabilityData] = useState({
    businessName: '',
    industry: '',
    capabilities: '',
    experience: '',
    certifications: '',
    location: ''
  });
  const [generatedStatement, setGeneratedStatement] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const registrationItems = [
    {
      id: 'duns_number',
      title: 'Obtain DUNS Number',
      description: 'Get a free DUNS number from Dun & Bradstreet (required for SAM registration)',
      category: 'Prerequisites'
    },
    {
      id: 'business_structure',
      title: 'Establish Business Structure',
      description: 'LLC, Corporation, or other legal entity with proper state registration',
      category: 'Prerequisites'
    },
    {
      id: 'ein_number',
      title: 'Get EIN from IRS',
      description: 'Federal Employer Identification Number (even for single-member LLCs)',
      category: 'Prerequisites'
    },
    {
      id: 'bank_account',
      title: 'Open Business Bank Account',
      description: 'Separate business banking account in the business name',
      category: 'Prerequisites'
    },
    {
      id: 'sam_registration',
      title: 'Register in SAM.gov',
      description: 'Complete System for Award Management registration',
      category: 'Registration'
    },
    {
      id: 'cage_code',
      title: 'Obtain CAGE Code',
      description: 'Commercial and Government Entity code (usually assigned during SAM registration)',
      category: 'Registration'
    },
    {
      id: 'naics_codes',
      title: 'Select NAICS Codes',
      description: 'Choose appropriate North American Industry Classification System codes',
      category: 'Registration'
    },
    {
      id: 'size_standards',
      title: 'Verify SBA Size Standards',
      description: 'Ensure your business meets small business size standards for chosen NAICS codes',
      category: 'Registration'
    },
    {
      id: 'veteran_certification',
      title: 'Apply for Veteran Certifications',
      description: 'SDVOSB (Service-Disabled Veteran-Owned Small Business) or VOSB certification',
      category: 'Certifications'
    },
    {
      id: 'capability_statement',
      title: 'Create Capability Statement',
      description: 'Professional one-page document showcasing your business capabilities',
      category: 'Marketing'
    },
    {
      id: 'past_performance',
      title: 'Document Past Performance',
      description: 'Gather documentation of previous work and client references',
      category: 'Marketing'
    },
    {
      id: 'procurement_databases',
      title: 'Register in Procurement Databases',
      description: 'DIBBS, GSA eBuy, and other relevant procurement portals',
      category: 'Marketing'
    }
  ];

  const industryOptions = [
    'Information Technology',
    'Professional Services',
    'Construction',
    'Manufacturing',
    'Transportation & Logistics',
    'Healthcare Services',
    'Maintenance & Repair',
    'Research & Development',
    'Training & Education',
    'Security Services',
    'Engineering',
    'Environmental Services',
    'Other'
  ];

  useEffect(() => {
    const userData = localStorage.getItem('vetright_user');
    if (userData) {
      setCurrentUser(JSON.parse(userData));
    } else {
      window.location.href = '/';
    }
  }, []);

  const handleChecklistToggle = (itemId) => {
    setRegistrationChecklist(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const generateCapabilityStatement = async () => {
    setLoading(true);
    setError(null);
    setGeneratedStatement('');

    try {
      const prompt = `Create a professional capability statement for a veteran-owned small business:

BUSINESS INFORMATION:
- Business Name: ${capabilityData.businessName}
- Industry: ${capabilityData.industry}
- Core Capabilities: ${capabilityData.capabilities}
- Experience: ${capabilityData.experience}
- Certifications: ${capabilityData.certifications}
- Location: ${capabilityData.location}
- Owner: ${currentUser.name} (Veteran)

Create a professional capability statement that includes:
1. Company overview highlighting veteran ownership
2. Core capabilities and services offered  
3. Key differentiators and competitive advantages
4. Past performance highlights
5. Certifications and qualifications
6. Contact information section
7. Relevant NAICS codes suggestion
8. Target market/customer focus

Format as a polished, professional document suitable for government contracting and business development. Include specific bullet points that demonstrate value proposition and capability to perform government contracts.

Make it compelling while maintaining professional tone appropriate for federal procurement opportunities.`;

      const response = await fetch('/api/generate-script', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          veteranName: currentUser.name,
          module: 'Business Capability Statement',
          statusSummary: prompt,
          userId: currentUser.id
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate capability statement');
      }

      const data = await response.json();
      setGeneratedStatement(data.script);
    } catch (err) {
      console.error('Generation error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedStatement);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  if (!currentUser) {
    return <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">Loading...</div>;
  }

  const completedItems = Object.keys(registrationChecklist).filter(key => registrationChecklist[key]).length;
  const totalItems = registrationItems.length;
  const completionPercentage = Math.round((completedItems / totalItems) * 100);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-inter">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 py-6">
        <div className="max-w-4xl mx-auto px-6 flex items-center">
          <button
            onClick={() => window.location.href = '/'}
            className="mr-4 p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div className="flex items-center">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center mr-4">
              <Briefcase size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">SAM.GOV Business Module</h1>
              <p className="text-gray-300">Small business registration and capability statements</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* Welcome Message */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-2">Welcome, {currentUser.name}</h2>
          <p className="text-gray-300">
            Navigate the federal contracting process with our comprehensive SAM.gov registration guide and professional capability statement generator.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex mb-8 bg-gray-800 rounded-xl p-2">
          <button
            onClick={() => setActiveTab('registration')}
            className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'registration'
                ? 'bg-orange-500 text-white'
                : 'text-gray-300 hover:text-white hover:bg-gray-700'
            }`}
          >
            <Building size={20} className="mr-2" />
            Registration Guide
          </button>
          <button
            onClick={() => setActiveTab('capability')}
            className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'capability'
                ? 'bg-orange-500 text-white'
                : 'text-gray-300 hover:text-white hover:bg-gray-700'
            }`}
          >
            <FileText size={20} className="mr-2" />
            Capability Statement
          </button>
        </div>

        {/* Registration Tab */}
        {activeTab === 'registration' && (
          <>
            {/* Progress Overview */}
            <div className="bg-gray-800 rounded-xl p-6 mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">SAM.gov Registration Progress</h3>
                <div className="text-2xl font-bold text-orange-400">{completionPercentage}%</div>
              </div>
              
              <div className="w-full bg-gray-700 rounded-full h-3 mb-4">
                <div 
                  className="bg-gradient-to-r from-orange-500 to-orange-400 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${completionPercentage}%` }}
                ></div>
              </div>
              
              <p className="text-gray-300 text-sm">
                {completedItems} of {totalItems} steps completed. Complete all steps to be ready for federal contracting.
              </p>
            </div>

            {/* Registration Checklist */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-bold mb-6 flex items-center">
                <Building size={20} className="mr-2 text-orange-400" />
                Federal Contracting Registration Checklist
              </h3>
              
              <div className="space-y-4">
                {registrationItems.map((item) => (
                  <div
                    key={item.id}
                    className={`p-4 rounded-lg border cursor-pointer transition-all ${
                      registrationChecklist[item.id]
                        ? 'bg-orange-500 bg-opacity-10 border-orange-500'
                        : 'bg-gray-700 border-gray-600 hover:border-gray-500'
                    }`}
                    onClick={() => handleChecklistToggle(item.id)}
                  >
                    <div className="flex items-start">
                      <div className="mr-3 mt-1">
                        {registrationChecklist[item.id] ? (
                          <CheckCircle size={20} className="text-orange-400" />
                        ) : (
                          <Circle size={20} className="text-gray-400" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center">
                          <h4 className="font-medium">{item.title}</h4>
                          <span className="ml-2 px-2 py-1 bg-orange-500 bg-opacity-20 text-orange-300 text-xs rounded">
                            {item.category}
                          </span>
                        </div>
                        <p className="text-gray-300 text-sm mt-1">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-500 bg-opacity-20 border border-blue-500 rounded-lg">
                <h4 className="font-bold text-blue-300 mb-2">Important Resources:</h4>
                <ul className="text-blue-300 text-sm space-y-1">
                  <li>• SAM.gov: Official registration portal</li>
                  <li>• SBA.gov: Small Business Administration resources</li>
                  <li>• VetBiz.gov: Veteran business certification</li>
                  <li>• FedBizOpps: Federal business opportunities</li>
                </ul>
              </div>
            </div>
          </>
        )}

        {/* Capability Statement Tab */}
        {activeTab === 'capability' && (
          <>
            <div className="bg-gray-800 rounded-xl p-6 mb-8">
              <h3 className="text-lg font-bold mb-6 flex items-center">
                <FileText size={20} className="mr-2 text-orange-400" />
                Capability Statement Generator
              </h3>

              <form onSubmit={(e) => { e.preventDefault(); generateCapabilityStatement(); }} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Business Name *</label>
                    <input
                      type="text"
                      required
                      value={capabilityData.businessName}
                      onChange={(e) => setCapabilityData({ ...capabilityData, businessName: e.target.value })}
                      placeholder="Your Business Name LLC"
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Primary Industry *</label>
                    <select
                      required
                      value={capabilityData.industry}
                      onChange={(e) => setCapabilityData({ ...capabilityData, industry: e.target.value })}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-400"
                    >
                      <option value="">Select Industry</option>
                      {industryOptions.map(industry => (
                        <option key={industry} value={industry}>{industry}</option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2">Core Capabilities & Services *</label>
                    <textarea
                      required
                      value={capabilityData.capabilities}
                      onChange={(e) => setCapabilityData({ ...capabilityData, capabilities: e.target.value })}
                      placeholder="List your main services, technical capabilities, and areas of expertise..."
                      rows={3}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-400 resize-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2">Experience & Past Performance</label>
                    <textarea
                      value={capabilityData.experience}
                      onChange={(e) => setCapabilityData({ ...capabilityData, experience: e.target.value })}
                      placeholder="Describe your relevant experience, notable projects, years in business, team size..."
                      rows={3}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-400 resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Certifications</label>
                    <input
                      type="text"
                      value={capabilityData.certifications}
                      onChange={(e) => setCapabilityData({ ...capabilityData, certifications: e.target.value })}
                      placeholder="SDVOSB, ISO certifications, security clearances, etc."
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Location</label>
                    <input
                      type="text"
                      value={capabilityData.location}
                      onChange={(e) => setCapabilityData({ ...capabilityData, location: e.target.value })}
                      placeholder="City, State"
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-400"
                    />
                  </div>
                </div>

                {error && (
                  <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-300 px-4 py-3 rounded-lg">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 px-6 rounded-lg font-medium transition-colors disabled:opacity-50 flex items-center justify-center"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Generating Statement...
                    </>
                  ) : (
                    <>
                      <FileText size={20} className="mr-2" />
                      Generate Capability Statement
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Generated Capability Statement */}
            {generatedStatement && (
              <div className="bg-gray-800 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold flex items-center">
                    <FileText size={20} className="mr-2 text-orange-400" />
                    Generated Capability Statement
                  </h3>
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    <span>{copied ? 'Copied!' : 'Copy Statement'}</span>
                  </button>
                </div>

                <div className="bg-gray-900 rounded-lg p-6 border border-gray-600">
                  <pre className="whitespace-pre-wrap text-gray-100 text-sm leading-relaxed">
                    {generatedStatement}
                  </pre>
                </div>

                <div className="mt-4 p-4 bg-green-500 bg-opacity-20 border border-green-500 rounded-lg">
                  <p className="text-green-300 text-sm">
                    <strong>Next Steps:</strong> Customize this statement with your specific details, add your logo and contact information, 
                    and format as a professional one-page document for marketing to potential clients and government agencies.
                  </p>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 border-t border-gray-700 py-6 mt-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-gray-300 text-sm">
            Flat-fee ad placements. No fee-splitting. RESPA/CROA/HIPAA compliant.
          </p>
        </div>
      </footer>
    </div>
  );
}