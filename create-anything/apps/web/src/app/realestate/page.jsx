'use client';

import { useState, useEffect } from 'react';
import { Home, ArrowLeft, CheckCircle, Circle, Mail, Copy, Check } from 'lucide-react';

export default function RealEstatePage() {
  const [currentUser, setCurrentUser] = useState(null);
  const [checkedItems, setCheckedItems] = useState({});
  const [emailData, setEmailData] = useState({
    recipientName: '',
    loanAmount: '',
    propertyAddress: '',
    timeline: ''
  });
  const [generatedEmail, setGeneratedEmail] = useState('');
  const [showEmailGenerator, setShowEmailGenerator] = useState(false);
  const [copied, setCopied] = useState(false);

  const vaLoanChecklist = [
    {
      id: 'eligibility',
      title: 'Verify VA Loan Eligibility',
      description: 'Confirm you have a valid Certificate of Eligibility (COE)',
      required: true
    },
    {
      id: 'credit_score',
      title: 'Check Credit Score',
      description: 'Most lenders require a minimum 620 credit score',
      required: true
    },
    {
      id: 'income_verification',
      title: 'Gather Income Documentation',
      description: 'Pay stubs, tax returns, employment verification letter',
      required: true
    },
    {
      id: 'debt_to_income',
      title: 'Calculate Debt-to-Income Ratio',
      description: 'Should typically be below 41% for VA loans',
      required: true
    },
    {
      id: 'down_payment',
      title: 'Prepare Funds (if needed)',
      description: 'VA loans allow $0 down, but you may choose to put money down',
      required: false
    },
    {
      id: 'closing_costs',
      title: 'Budget for Closing Costs',
      description: '2-5% of loan amount (some can be financed or paid by seller)',
      required: true
    },
    {
      id: 'funding_fee',
      title: 'Understand VA Funding Fee',
      description: 'Typically 2.3% for first-time use (can be financed)',
      required: true
    },
    {
      id: 'property_requirements',
      title: 'Review Property Requirements',
      description: 'Must be your primary residence and meet VA standards',
      required: true
    },
    {
      id: 'va_appraisal',
      title: 'Prepare for VA Appraisal',
      description: 'VA will order appraisal to ensure property value and condition',
      required: true
    },
    {
      id: 'lender_selection',
      title: 'Choose VA-Approved Lender',
      description: 'Find a lender experienced with VA loans',
      required: true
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

  const handleChecklistToggle = (itemId) => {
    setCheckedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const generateEmail = () => {
    const completedItems = Object.keys(checkedItems).filter(key => checkedItems[key]).length;
    const totalItems = vaLoanChecklist.length;
    
    const emailTemplate = `Subject: VA Loan Pre-Qualification Inquiry - ${emailData.recipientName || '[Recipient Name]'}

Dear ${emailData.recipientName || '[Recipient Name]'},

I hope this email finds you well. I am a veteran interested in utilizing my VA loan benefits to purchase a home, and I would like to discuss my pre-qualification options with your institution.

**Loan Details:**
- Estimated Loan Amount: ${emailData.loanAmount || '[Loan Amount]'}
- Property Address (if identified): ${emailData.propertyAddress || '[Property Address/Area]'}
- Target Timeline: ${emailData.timeline || '[Timeline]'}

**VA Loan Readiness Status:**
I have completed ${completedItems} out of ${totalItems} key preparation items from my VA loan readiness checklist, including:

${Object.keys(checkedItems)
  .filter(key => checkedItems[key])
  .map(key => {
    const item = vaLoanChecklist.find(item => item.id === key);
    return `✓ ${item.title}`;
  })
  .join('\n')}

**Next Steps:**
I would appreciate the opportunity to discuss:
- Pre-qualification requirements specific to your institution
- Current VA loan interest rates and terms
- Timeline for loan processing
- Any additional documentation you may require

I am committed to moving forward with a qualified lender who understands the unique aspects of VA loans and can guide me through the process efficiently.

Thank you for your time and consideration. I look forward to hearing from you soon.

Best regards,
${currentUser?.name || '[Your Name]'}
${currentUser?.email || '[Your Email]'}

---
This email was generated using JamalAI VetRight Suite - a RESPA/CROA/HIPAA compliant veteran services platform.`;

    setGeneratedEmail(emailTemplate);
  };

  const copyEmailToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  if (!currentUser) {
    return <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">Loading...</div>;
  }

  const completedItems = Object.keys(checkedItems).filter(key => checkedItems[key]).length;
  const totalItems = vaLoanChecklist.length;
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
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mr-4">
              <Home size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Real Estate Module</h1>
              <p className="text-gray-300">VA loan readiness and email templates</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* Welcome Message */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-2">Welcome, {currentUser.name}</h2>
          <p className="text-gray-300">
            Prepare for your VA loan application with our comprehensive readiness checklist and generate professional emails to lenders.
          </p>
        </div>

        {/* Progress Overview */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">VA Loan Readiness Progress</h3>
            <div className="text-2xl font-bold text-green-400">{completionPercentage}%</div>
          </div>
          
          <div className="w-full bg-gray-700 rounded-full h-3 mb-4">
            <div 
              className="bg-gradient-to-r from-green-500 to-green-400 h-3 rounded-full transition-all duration-300"
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>
          
          <p className="text-gray-300 text-sm">
            Complete all items to maximize your approval chances. {completedItems} of {totalItems} items completed.
          </p>
        </div>

        {/* VA Loan Checklist */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <h3 className="text-lg font-bold mb-6">VA Loan Readiness Checklist</h3>
          
          <div className="space-y-4">
            {vaLoanChecklist.map((item) => (
              <div
                key={item.id}
                className={`p-4 rounded-lg border cursor-pointer transition-all ${
                  checkedItems[item.id]
                    ? 'bg-green-500 bg-opacity-10 border-green-500'
                    : 'bg-gray-700 border-gray-600 hover:border-gray-500'
                }`}
                onClick={() => handleChecklistToggle(item.id)}
              >
                <div className="flex items-start">
                  <div className="mr-3 mt-1">
                    {checkedItems[item.id] ? (
                      <CheckCircle size={20} className="text-green-400" />
                    ) : (
                      <Circle size={20} className="text-gray-400" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center">
                      <h4 className="font-medium">{item.title}</h4>
                      {item.required && (
                        <span className="ml-2 px-2 py-1 bg-red-500 bg-opacity-20 text-red-300 text-xs rounded">
                          Required
                        </span>
                      )}
                    </div>
                    <p className="text-gray-300 text-sm mt-1">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Email Generator */}
        <div className="bg-gray-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold flex items-center">
              <Mail size={20} className="mr-2 text-blue-400" />
              Lender Email Generator
            </h3>
            <button
              onClick={() => setShowEmailGenerator(!showEmailGenerator)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              {showEmailGenerator ? 'Hide Generator' : 'Generate Email'}
            </button>
          </div>

          {showEmailGenerator && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Recipient Name</label>
                  <input
                    type="text"
                    value={emailData.recipientName}
                    onChange={(e) => setEmailData({ ...emailData, recipientName: e.target.value })}
                    placeholder="Loan Officer or Institution Name"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-400"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Estimated Loan Amount</label>
                  <input
                    type="text"
                    value={emailData.loanAmount}
                    onChange={(e) => setEmailData({ ...emailData, loanAmount: e.target.value })}
                    placeholder="$300,000"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-400"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Property Address/Area</label>
                  <input
                    type="text"
                    value={emailData.propertyAddress}
                    onChange={(e) => setEmailData({ ...emailData, propertyAddress: e.target.value })}
                    placeholder="123 Main St or General Area"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-400"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Target Timeline</label>
                  <select
                    value={emailData.timeline}
                    onChange={(e) => setEmailData({ ...emailData, timeline: e.target.value })}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-400"
                  >
                    <option value="">Select Timeline</option>
                    <option value="Within 30 days">Within 30 days</option>
                    <option value="1-3 months">1-3 months</option>
                    <option value="3-6 months">3-6 months</option>
                    <option value="6+ months">6+ months</option>
                  </select>
                </div>
              </div>

              <button
                onClick={generateEmail}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 px-6 rounded-lg font-medium transition-colors mb-6"
              >
                Generate Professional Email
              </button>

              {generatedEmail && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-medium">Generated Email</h4>
                    <button
                      onClick={copyEmailToClipboard}
                      className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors"
                    >
                      {copied ? <Check size={16} /> : <Copy size={16} />}
                      <span>{copied ? 'Copied!' : 'Copy Email'}</span>
                    </button>
                  </div>
                  
                  <div className="bg-gray-900 rounded-lg p-6 border border-gray-600">
                    <pre className="whitespace-pre-wrap text-gray-100 text-sm leading-relaxed">
                      {generatedEmail}
                    </pre>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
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