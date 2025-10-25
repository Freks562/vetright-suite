'use client';

import { useState, useEffect } from 'react';
import { Scale, ArrowLeft, FileText, Mail, Copy, Check, AlertTriangle } from 'lucide-react';

export default function LegalPage() {
  const [currentUser, setCurrentUser] = useState(null);
  const [issueData, setIssueData] = useState({
    issueType: '',
    description: '',
    timeframe: '',
    documentation: '',
    desiredOutcome: ''
  });
  const [generatedContent, setGeneratedContent] = useState({
    checklist: '',
    email: ''
  });
  const [activeTab, setActiveTab] = useState('assessment');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState('');

  const legalCategories = [
    'Disability Benefits',
    'Employment Issues',
    'Family Law',
    'Housing/Landlord Issues',
    'Consumer Protection',
    'Bankruptcy/Debt',
    'Immigration',
    'Criminal Defense',
    'Personal Injury',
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

  const generateLegalContent = async () => {
    setLoading(true);
    setError(null);
    setGeneratedContent({ checklist: '', email: '' });

    try {
      // Generate evidence checklist
      const checklistPrompt = `Create a comprehensive evidence checklist for a legal issue:

ISSUE DETAILS:
- Type: ${issueData.issueType}
- Description: ${issueData.description}
- Timeframe: ${issueData.timeframe}
- Existing Documentation: ${issueData.documentation}
- Desired Outcome: ${issueData.desiredOutcome}

Create a detailed evidence checklist that includes:
1. Documents to gather
2. Records to obtain
3. Witnesses to contact
4. Evidence to preserve
5. Timeline of events to document
6. Photos/physical evidence needed
7. Professional records/reports required

Format as a clear, actionable checklist that can help organize the case.`;

      const checklistResponse = await fetch('/api/generate-script', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          veteranName: currentUser.name,
          module: 'Legal Evidence Checklist',
          statusSummary: checklistPrompt,
          userId: currentUser.id
        }),
      });

      if (!checklistResponse.ok) {
        throw new Error('Failed to generate evidence checklist');
      }

      const checklistData = await checklistResponse.json();

      // Generate law firm email
      const emailPrompt = `Create a professional email to a law firm for legal consultation:

VETERAN DETAILS:
- Name: ${currentUser.name}
- Email: ${currentUser.email}

ISSUE DETAILS:
- Type: ${issueData.issueType}
- Description: ${issueData.description}
- Timeframe: ${issueData.timeframe}
- Documentation Available: ${issueData.documentation || 'Will be provided during consultation'}
- Desired Outcome: ${issueData.desiredOutcome}

Create a professional consultation request email that:
1. Introduces the veteran professionally
2. Clearly describes the legal issue
3. Shows preparedness with documentation
4. Requests consultation/representation
5. Demonstrates understanding of legal process
6. Maintains appropriate professional tone

Make it clear this is a consultation request, not seeking specific legal advice via email.`;

      const emailResponse = await fetch('/api/generate-script', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          veteranName: currentUser.name,
          module: 'Legal Consultation Email',
          statusSummary: emailPrompt,
          userId: currentUser.id
        }),
      });

      if (!emailResponse.ok) {
        throw new Error('Failed to generate consultation email');
      }

      const emailData = await emailResponse.json();

      setGeneratedContent({
        checklist: checklistData.script,
        email: emailData.script
      });

    } catch (err) {
      console.error('Content generation error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (content, type) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(type);
      setTimeout(() => setCopied(''), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  if (!currentUser) {
    return <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">Loading...</div>;
  }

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
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center mr-4">
              <Scale size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Legal Triage Module</h1>
              <p className="text-gray-300">Legal issue assessment and guidance</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* Welcome Message */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-2">Welcome, {currentUser.name}</h2>
          <p className="text-gray-300">
            Get organized for legal consultation with evidence checklists and professional communication templates.
          </p>
          
          <div className="mt-4 p-4 bg-yellow-500 bg-opacity-20 border border-yellow-500 rounded-lg">
            <div className="flex items-start">
              <AlertTriangle size={20} className="text-yellow-300 mr-3 mt-0.5" />
              <div>
                <p className="text-yellow-300 text-sm">
                  <strong>Important:</strong> This module provides organizational tools and templates only. 
                  It does not provide legal advice. Always consult with a qualified attorney for legal matters.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex mb-8 bg-gray-800 rounded-xl p-2">
          <button
            onClick={() => setActiveTab('assessment')}
            className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'assessment'
                ? 'bg-red-500 text-white'
                : 'text-gray-300 hover:text-white hover:bg-gray-700'
            }`}
          >
            <FileText size={20} className="mr-2" />
            Issue Assessment
          </button>
          <button
            onClick={() => setActiveTab('results')}
            className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'results'
                ? 'bg-red-500 text-white'
                : 'text-gray-300 hover:text-white hover:bg-gray-700'
            }`}
            disabled={!generatedContent.checklist}
          >
            <Mail size={20} className="mr-2" />
            Generated Materials
          </button>
        </div>

        {/* Assessment Tab */}
        {activeTab === 'assessment' && (
          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-bold mb-6 flex items-center">
              <FileText size={20} className="mr-2 text-red-400" />
              Legal Issue Assessment
            </h3>

            <form onSubmit={(e) => { e.preventDefault(); generateLegalContent(); }} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Issue Category *</label>
                <select
                  required
                  value={issueData.issueType}
                  onChange={(e) => setIssueData({ ...issueData, issueType: e.target.value })}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-red-400"
                >
                  <option value="">Select Issue Type</option>
                  {legalCategories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Issue Description *</label>
                <textarea
                  required
                  value={issueData.description}
                  onChange={(e) => setIssueData({ ...issueData, description: e.target.value })}
                  placeholder="Describe your legal issue in detail. Include what happened, when it happened, who was involved, and any actions taken so far..."
                  rows={4}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-red-400 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Timeframe</label>
                <select
                  value={issueData.timeframe}
                  onChange={(e) => setIssueData({ ...issueData, timeframe: e.target.value })}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-red-400"
                >
                  <option value="">Select Timeframe</option>
                  <option value="Within the last week">Within the last week</option>
                  <option value="Within the last month">Within the last month</option>
                  <option value="1-6 months ago">1-6 months ago</option>
                  <option value="6-12 months ago">6-12 months ago</option>
                  <option value="Over a year ago">Over a year ago</option>
                  <option value="Ongoing issue">Ongoing issue</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Existing Documentation</label>
                <textarea
                  value={issueData.documentation}
                  onChange={(e) => setIssueData({ ...issueData, documentation: e.target.value })}
                  placeholder="List any documents, emails, contracts, photos, or other evidence you currently have..."
                  rows={3}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-red-400 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Desired Outcome *</label>
                <textarea
                  required
                  value={issueData.desiredOutcome}
                  onChange={(e) => setIssueData({ ...issueData, desiredOutcome: e.target.value })}
                  placeholder="What would you like to achieve? (compensation, resolution, prevention, etc.)"
                  rows={2}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-red-400 resize-none"
                />
              </div>

              {error && (
                <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-300 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-red-500 hover:bg-red-600 text-white py-3 px-6 rounded-lg font-medium transition-colors disabled:opacity-50 flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Generating Legal Materials...
                  </>
                ) : (
                  <>
                    <FileText size={20} className="mr-2" />
                    Generate Evidence Checklist & Email
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {/* Results Tab */}
        {activeTab === 'results' && generatedContent.checklist && (
          <div className="space-y-8">
            {/* Evidence Checklist */}
            <div className="bg-gray-800 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold flex items-center">
                  <FileText size={20} className="mr-2 text-red-400" />
                  Evidence Checklist
                </h3>
                <button
                  onClick={() => copyToClipboard(generatedContent.checklist, 'checklist')}
                  className="flex items-center space-x-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  {copied === 'checklist' ? <Check size={16} /> : <Copy size={16} />}
                  <span>{copied === 'checklist' ? 'Copied!' : 'Copy Checklist'}</span>
                </button>
              </div>

              <div className="bg-gray-900 rounded-lg p-6 border border-gray-600">
                <pre className="whitespace-pre-wrap text-gray-100 text-sm leading-relaxed">
                  {generatedContent.checklist}
                </pre>
              </div>
            </div>

            {/* Law Firm Email */}
            <div className="bg-gray-800 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold flex items-center">
                  <Mail size={20} className="mr-2 text-red-400" />
                  Law Firm Consultation Email
                </h3>
                <button
                  onClick={() => copyToClipboard(generatedContent.email, 'email')}
                  className="flex items-center space-x-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  {copied === 'email' ? <Check size={16} /> : <Copy size={16} />}
                  <span>{copied === 'email' ? 'Copied!' : 'Copy Email'}</span>
                </button>
              </div>

              <div className="bg-gray-900 rounded-lg p-6 border border-gray-600">
                <pre className="whitespace-pre-wrap text-gray-100 text-sm leading-relaxed">
                  {generatedContent.email}
                </pre>
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-bold mb-4">Next Steps</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Use the evidence checklist to gather all relevant documentation</li>
                <li>• Research and identify qualified attorneys in your area</li>
                <li>• Customize the email template with specific attorney/firm information</li>
                <li>• Prepare for initial consultation by organizing your materials</li>
                <li>• Remember: Most attorneys offer free initial consultations</li>
              </ul>
            </div>
          </div>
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