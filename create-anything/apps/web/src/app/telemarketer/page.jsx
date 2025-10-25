"use client";

import { useState, useEffect } from "react";
import {
  Phone,
  ArrowLeft,
  Copy,
  Check,
  User,
  FileText,
  AlertTriangle,
  Shield,
} from "lucide-react";

export default function TelemarketerPage() {
  const [currentUser, setCurrentUser] = useState(null);
  const [formData, setFormData] = useState({
    veteranName: "",
    module: "Real Estate",
    statusSummary: "",
    safetyFlags: {
      mentalHealthRisk: false,
    },
    compliance: {
      isSDVOSB: true,
      respaSafe: true,
      noFeeSplit: true,
    },
  });
  const [generatedScript, setGeneratedScript] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const modules = [
    "Real Estate",
    "Legal",
    "Bank",
    "Escapes",
    "SAM.GOV",
    "Other",
  ];

  useEffect(() => {
    const userData = localStorage.getItem("vetright_user");
    if (userData) {
      setCurrentUser(JSON.parse(userData));
    } else {
      // Redirect to home if no user data
      window.location.href = "/";
    }
  }, []);

  const handleGenerateScript = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setGeneratedScript("");

    try {
      const response = await fetch("/api/generate-telemarketer-script", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          veteranName: formData.veteranName,
          module: formData.module,
          statusSummary: formData.statusSummary,
          safetyFlags: formData.safetyFlags,
          compliance: formData.compliance,
          userId: currentUser?.id,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to generate script");
      }

      const data = await response.json();
      setGeneratedScript(data.script);
    } catch (err) {
      console.error("Script generation error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedScript);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white font-inter">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 py-6">
        <div className="max-w-4xl mx-auto px-6 flex items-center">
          <button
            onClick={() => (window.location.href = "/")}
            className="mr-4 p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div className="flex items-center">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center mr-4">
              <Phone size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Telemarketer Module</h1>
              <p className="text-gray-300">Generate compliant call scripts</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* Welcome Message */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-2">
            Welcome, {currentUser.name}
          </h2>
          <p className="text-gray-300">
            Generate professional, compliant telemarketer scripts for veteran
            outreach. Our AI ensures all scripts meet RESPA/CROA/HIPAA
            compliance requirements.
          </p>
        </div>

        {/* Script Generation Form */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <h3 className="text-lg font-bold mb-4 flex items-center">
            <User size={20} className="mr-2 text-green-400" />
            Script Parameters
          </h3>

          <form onSubmit={handleGenerateScript} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Veteran Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.veteranName}
                  onChange={(e) =>
                    setFormData({ ...formData, veteranName: e.target.value })
                  }
                  placeholder="Enter the veteran's name"
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-green-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Module Type *
                </label>
                <select
                  value={formData.module}
                  onChange={(e) =>
                    setFormData({ ...formData, module: e.target.value })
                  }
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-green-400"
                >
                  {modules.map((module) => (
                    <option key={module} value={module}>
                      {module}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Status Summary / Notes
              </label>
              <textarea
                value={formData.statusSummary}
                onChange={(e) =>
                  setFormData({ ...formData, statusSummary: e.target.value })
                }
                placeholder="Enter any specific information about the veteran's situation, interests, or needs..."
                rows={3}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-green-400 resize-none"
              />
            </div>

            {/* Safety Flags */}
            <div className="bg-gray-700 rounded-lg p-4">
              <h4 className="text-sm font-bold mb-3 flex items-center text-yellow-400">
                <AlertTriangle size={16} className="mr-2" />
                Safety Assessment
              </h4>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.safetyFlags.mentalHealthRisk}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      safetyFlags: {
                        ...formData.safetyFlags,
                        mentalHealthRisk: e.target.checked,
                      },
                    })
                  }
                  className="mr-3 w-4 h-4 text-yellow-400 bg-gray-600 border-gray-500 rounded focus:ring-yellow-400"
                />
                <span className="text-sm text-yellow-300">
                  Mental health/crisis indicators mentioned (requires safety
                  protocol)
                </span>
              </label>
            </div>

            {/* Compliance Settings */}
            <div className="bg-gray-700 rounded-lg p-4">
              <h4 className="text-sm font-bold mb-3 flex items-center text-green-400">
                <Shield size={16} className="mr-2" />
                Compliance Settings
              </h4>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.compliance.isSDVOSB}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        compliance: {
                          ...formData.compliance,
                          isSDVOSB: e.target.checked,
                        },
                      })
                    }
                    className="mr-3 w-4 h-4 text-green-400 bg-gray-600 border-gray-500 rounded focus:ring-green-400"
                  />
                  <span className="text-sm">
                    Service-Disabled Veteran-Owned Small Business (SDVOSB)
                  </span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.compliance.respaSafe}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        compliance: {
                          ...formData.compliance,
                          respaSafe: e.target.checked,
                        },
                      })
                    }
                    className="mr-3 w-4 h-4 text-green-400 bg-gray-600 border-gray-500 rounded focus:ring-green-400"
                  />
                  <span className="text-sm">
                    RESPA-compliant (flat-fee advertising only)
                  </span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.compliance.noFeeSplit}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        compliance: {
                          ...formData.compliance,
                          noFeeSplit: e.target.checked,
                        },
                      })
                    }
                    className="mr-3 w-4 h-4 text-green-400 bg-gray-600 border-gray-500 rounded focus:ring-green-400"
                  />
                  <span className="text-sm">No fee splitting or kickbacks</span>
                </label>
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
              className="w-full bg-green-500 hover:bg-green-600 text-white py-3 px-6 rounded-lg font-medium transition-colors disabled:opacity-50 flex items-center justify-center"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Generating Script...
                </>
              ) : (
                <>
                  <FileText size={20} className="mr-2" />
                  Generate Script
                </>
              )}
            </button>
          </form>
        </div>

        {/* Generated Script Display */}
        {generatedScript && (
          <div className="bg-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold flex items-center">
                <FileText size={20} className="mr-2 text-green-400" />
                Generated Call Script
              </h3>
              <button
                onClick={copyToClipboard}
                className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? "Copied!" : "Copy Script"}</span>
              </button>
            </div>

            <div className="bg-gray-900 rounded-lg p-6 border border-gray-600">
              <div className="prose prose-invert max-w-none">
                <pre className="whitespace-pre-wrap text-gray-100 text-sm leading-relaxed font-mono">
                  {generatedScript}
                </pre>
              </div>
            </div>

            <div className="mt-4 p-4 bg-yellow-500 bg-opacity-20 border border-yellow-500 rounded-lg">
              <p className="text-yellow-300 text-sm">
                <strong>Compliance Note:</strong> This script has been generated
                to meet RESPA/CROA/HIPAA compliance standards. Always ensure
                proper consent is obtained before proceeding with any call. If
                mental health risk was flagged, follow up with wellness support
                immediately after the call.
              </p>
            </div>
          </div>
        )}

        {/* Instructions */}
        {!generatedScript && (
          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-bold mb-4">How to Use This Module</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                • Enter the veteran's name and select the appropriate module
              </li>
              <li>• Add any relevant status or situation details</li>
              <li>
                • Check safety flags if mental health concerns are indicated
              </li>
              <li>• Verify compliance settings match your business model</li>
              <li>
                • Click "Generate Script" to create a compliant call script
              </li>
              <li>• Follow the structured format for professional outreach</li>
              <li>• All scripts include required compliance disclosures</li>
            </ul>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 border-t border-gray-700 py-6 mt-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-gray-300 text-sm">
            Flat-fee ad placements. No fee-splitting. RESPA/CROA/HIPAA
            compliant.
          </p>
        </div>
      </footer>
    </div>
  );
}
