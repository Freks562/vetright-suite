'use client';

import { useState, useEffect } from 'react';
import { Building2, ArrowLeft, DollarSign, CreditCard, CheckCircle, Circle, Calculator, TrendingUp } from 'lucide-react';

export default function BankPage() {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState('budget');
  const [budgetData, setBudgetData] = useState({
    monthlyIncome: '',
    housing: '',
    transportation: '',
    food: '',
    utilities: '',
    insurance: '',
    debts: '',
    entertainment: '',
    savings: '',
    other: ''
  });
  const [creditChecklist, setCreditChecklist] = useState({});

  const creditHygieneItems = [
    {
      id: 'credit_report',
      title: 'Check Your Credit Reports',
      description: 'Get free reports from all three bureaus at annualcreditreport.com',
      category: 'Monitoring'
    },
    {
      id: 'dispute_errors',
      title: 'Dispute Any Errors',
      description: 'File disputes directly with credit bureaus for any incorrect information',
      category: 'Cleanup'
    },
    {
      id: 'payment_history',
      title: 'Make All Payments On Time',
      description: 'Payment history is 35% of your credit score - most important factor',
      category: 'Payment'
    },
    {
      id: 'credit_utilization',
      title: 'Keep Credit Utilization Below 30%',
      description: 'Ideally below 10% - pay down credit card balances',
      category: 'Utilization'
    },
    {
      id: 'old_accounts',
      title: 'Keep Old Accounts Open',
      description: 'Length of credit history matters - avoid closing old cards',
      category: 'History'
    },
    {
      id: 'credit_mix',
      title: 'Maintain Good Credit Mix',
      description: 'Have different types of credit (cards, installment loans, etc.)',
      category: 'Mix'
    },
    {
      id: 'new_inquiries',
      title: 'Limit New Credit Inquiries',
      description: 'Too many inquiries in short time can lower your score',
      category: 'Inquiries'
    },
    {
      id: 'authorized_users',
      title: 'Consider Authorized User Status',
      description: 'Being added to someone else\'s account with good history can help',
      category: 'Strategy'
    },
    {
      id: 'secured_card',
      title: 'Use Secured Card if Needed',
      description: 'For building credit when other options aren\'t available',
      category: 'Building'
    },
    {
      id: 'debt_payoff',
      title: 'Pay Off High-Interest Debt First',
      description: 'Focus on credit cards and high-rate loans',
      category: 'Payoff'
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

  const calculateBudget = () => {
    const income = parseFloat(budgetData.monthlyIncome) || 0;
    const expenses = [
      'housing', 'transportation', 'food', 'utilities', 
      'insurance', 'debts', 'entertainment', 'savings', 'other'
    ].reduce((total, key) => {
      return total + (parseFloat(budgetData[key]) || 0);
    }, 0);
    
    return {
      income,
      totalExpenses: expenses,
      remaining: income - expenses,
      percentages: {
        housing: income > 0 ? ((parseFloat(budgetData.housing) || 0) / income * 100).toFixed(1) : 0,
        transportation: income > 0 ? ((parseFloat(budgetData.transportation) || 0) / income * 100).toFixed(1) : 0,
        food: income > 0 ? ((parseFloat(budgetData.food) || 0) / income * 100).toFixed(1) : 0,
        debts: income > 0 ? ((parseFloat(budgetData.debts) || 0) / income * 100).toFixed(1) : 0,
        savings: income > 0 ? ((parseFloat(budgetData.savings) || 0) / income * 100).toFixed(1) : 0
      }
    };
  };

  const handleChecklistToggle = (itemId) => {
    setCreditChecklist(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const budgetResults = calculateBudget();
  const completedCreditItems = Object.keys(creditChecklist).filter(key => creditChecklist[key]).length;
  const creditCompletionPercentage = Math.round((completedCreditItems / creditHygieneItems.length) * 100);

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
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center mr-4">
              <Building2 size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Banking Module</h1>
              <p className="text-gray-300">Budget tools and credit hygiene guidance</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* Welcome Message */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-2">Welcome, {currentUser.name}</h2>
          <p className="text-gray-300">
            Take control of your finances with budget planning tools and credit improvement strategies.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex mb-8 bg-gray-800 rounded-xl p-2">
          <button
            onClick={() => setActiveTab('budget')}
            className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'budget'
                ? 'bg-purple-500 text-white'
                : 'text-gray-300 hover:text-white hover:bg-gray-700'
            }`}
          >
            <Calculator size={20} className="mr-2" />
            Budget Planner
          </button>
          <button
            onClick={() => setActiveTab('credit')}
            className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'credit'
                ? 'bg-purple-500 text-white'
                : 'text-gray-300 hover:text-white hover:bg-gray-700'
            }`}
          >
            <CreditCard size={20} className="mr-2" />
            Credit Hygiene
          </button>
        </div>

        {/* Budget Tab */}
        {activeTab === 'budget' && (
          <>
            {/* Budget Input Form */}
            <div className="bg-gray-800 rounded-xl p-6 mb-8">
              <h3 className="text-lg font-bold mb-6 flex items-center">
                <DollarSign size={20} className="mr-2 text-purple-400" />
                Monthly Budget Calculator
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Monthly Income (After Tax)</label>
                  <input
                    type="number"
                    value={budgetData.monthlyIncome}
                    onChange={(e) => setBudgetData({ ...budgetData, monthlyIncome: e.target.value })}
                    placeholder="5000"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Housing (Rent/Mortgage)</label>
                  <input
                    type="number"
                    value={budgetData.housing}
                    onChange={(e) => setBudgetData({ ...budgetData, housing: e.target.value })}
                    placeholder="1500"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Transportation</label>
                  <input
                    type="number"
                    value={budgetData.transportation}
                    onChange={(e) => setBudgetData({ ...budgetData, transportation: e.target.value })}
                    placeholder="400"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Food & Dining</label>
                  <input
                    type="number"
                    value={budgetData.food}
                    onChange={(e) => setBudgetData({ ...budgetData, food: e.target.value })}
                    placeholder="600"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Utilities</label>
                  <input
                    type="number"
                    value={budgetData.utilities}
                    onChange={(e) => setBudgetData({ ...budgetData, utilities: e.target.value })}
                    placeholder="200"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Insurance</label>
                  <input
                    type="number"
                    value={budgetData.insurance}
                    onChange={(e) => setBudgetData({ ...budgetData, insurance: e.target.value })}
                    placeholder="300"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Debt Payments</label>
                  <input
                    type="number"
                    value={budgetData.debts}
                    onChange={(e) => setBudgetData({ ...budgetData, debts: e.target.value })}
                    placeholder="500"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Entertainment</label>
                  <input
                    type="number"
                    value={budgetData.entertainment}
                    onChange={(e) => setBudgetData({ ...budgetData, entertainment: e.target.value })}
                    placeholder="200"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Savings</label>
                  <input
                    type="number"
                    value={budgetData.savings}
                    onChange={(e) => setBudgetData({ ...budgetData, savings: e.target.value })}
                    placeholder="500"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Other Expenses</label>
                  <input
                    type="number"
                    value={budgetData.other}
                    onChange={(e) => setBudgetData({ ...budgetData, other: e.target.value })}
                    placeholder="300"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-400"
                  />
                </div>
              </div>
            </div>

            {/* Budget Results */}
            {budgetData.monthlyIncome && (
              <div className="bg-gray-800 rounded-xl p-6 mb-8">
                <h3 className="text-lg font-bold mb-6 flex items-center">
                  <TrendingUp size={20} className="mr-2 text-purple-400" />
                  Budget Analysis
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">
                      ${budgetResults.income.toLocaleString()}
                    </div>
                    <div className="text-gray-300 text-sm">Monthly Income</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-400">
                      ${budgetResults.totalExpenses.toLocaleString()}
                    </div>
                    <div className="text-gray-300 text-sm">Total Expenses</div>
                  </div>
                  <div className="text-center">
                    <div className={`text-2xl font-bold ${budgetResults.remaining >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      ${budgetResults.remaining.toLocaleString()}
                    </div>
                    <div className="text-gray-300 text-sm">Remaining</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>Housing</span>
                    <span className={`${parseFloat(budgetResults.percentages.housing) > 30 ? 'text-red-400' : 'text-green-400'}`}>
                      {budgetResults.percentages.housing}% (Target: &lt;30%)
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Transportation</span>
                    <span>{budgetResults.percentages.transportation}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Food</span>
                    <span>{budgetResults.percentages.food}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Debt Payments</span>
                    <span className={`${parseFloat(budgetResults.percentages.debts) > 36 ? 'text-red-400' : 'text-green-400'}`}>
                      {budgetResults.percentages.debts}% (Target: &lt;36%)
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Savings</span>
                    <span className={`${parseFloat(budgetResults.percentages.savings) < 20 ? 'text-yellow-400' : 'text-green-400'}`}>
                      {budgetResults.percentages.savings}% (Target: 20%+)
                    </span>
                  </div>
                </div>

                {budgetResults.remaining < 0 && (
                  <div className="mt-4 p-4 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg">
                    <p className="text-red-300 text-sm">
                      <strong>Budget Alert:</strong> Your expenses exceed your income by ${Math.abs(budgetResults.remaining).toLocaleString()}. 
                      Consider reducing expenses or increasing income.
                    </p>
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {/* Credit Hygiene Tab */}
        {activeTab === 'credit' && (
          <>
            {/* Credit Progress */}
            <div className="bg-gray-800 rounded-xl p-6 mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">Credit Improvement Progress</h3>
                <div className="text-2xl font-bold text-purple-400">{creditCompletionPercentage}%</div>
              </div>
              
              <div className="w-full bg-gray-700 rounded-full h-3 mb-4">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-purple-400 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${creditCompletionPercentage}%` }}
                ></div>
              </div>
              
              <p className="text-gray-300 text-sm">
                {completedCreditItems} of {creditHygieneItems.length} credit hygiene tasks completed.
              </p>
            </div>

            {/* Credit Hygiene Checklist */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-bold mb-6 flex items-center">
                <CreditCard size={20} className="mr-2 text-purple-400" />
                DIY Credit Hygiene Checklist
              </h3>

              <div className="mb-4 p-4 bg-yellow-500 bg-opacity-20 border border-yellow-500 rounded-lg">
                <p className="text-yellow-300 text-sm">
                  <strong>Compliance Notice:</strong> This is educational information only. 
                  We do not provide credit repair services or make claims about improving your credit score.
                </p>
              </div>
              
              <div className="space-y-4">
                {creditHygieneItems.map((item) => (
                  <div
                    key={item.id}
                    className={`p-4 rounded-lg border cursor-pointer transition-all ${
                      creditChecklist[item.id]
                        ? 'bg-purple-500 bg-opacity-10 border-purple-500'
                        : 'bg-gray-700 border-gray-600 hover:border-gray-500'
                    }`}
                    onClick={() => handleChecklistToggle(item.id)}
                  >
                    <div className="flex items-start">
                      <div className="mr-3 mt-1">
                        {creditChecklist[item.id] ? (
                          <CheckCircle size={20} className="text-purple-400" />
                        ) : (
                          <Circle size={20} className="text-gray-400" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center">
                          <h4 className="font-medium">{item.title}</h4>
                          <span className="ml-2 px-2 py-1 bg-purple-500 bg-opacity-20 text-purple-300 text-xs rounded">
                            {item.category}
                          </span>
                        </div>
                        <p className="text-gray-300 text-sm mt-1">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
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