
import React, { useState } from 'react';
import { CreditProfile } from '../types';

interface CreditProfileFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (profile: CreditProfile) => void;
  initialProfile: CreditProfile;
}

const CreditProfileForm: React.FC<CreditProfileFormProps> = ({ isOpen, onClose, onSave, initialProfile }) => {
  const [profile, setProfile] = useState<CreditProfile>(initialProfile);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(profile);
  };

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const numericFields = ['score', 'ageOfOldestAccount', 'recentInquiries'];
    if (numericFields.includes(name)) {
      setProfile(prev => ({ ...prev, [name]: Number(value) }));
    } else {
      setProfile(prev => ({ ...prev, [name]: value }));
    }
  };

  const handlePaymentHistoryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      paymentHistory: {
        ...prev.paymentHistory,
        [name]: Number(value)
      }
    }));
  };

  // Card Handlers
  const handleCardChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const newCards = [...profile.cards];
    newCards[index] = { ...newCards[index], [name]: name === 'name' ? value : Number(value) };
    setProfile(prev => ({ ...prev, cards: newCards }));
  };

  const handleAddCard = () => {
    setProfile(prev => ({
      ...prev,
      cards: [...prev.cards, { id: `card-${Date.now()}`, name: '', limit: 0, balance: 0 }]
    }));
  };

  const handleRemoveCard = (id: string) => {
    setProfile(prev => ({
      ...prev,
      cards: prev.cards.filter(card => card.id !== id)
    }));
  };

  // Loan Handlers
  const handleLoanChange = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const newLoans = [...profile.loans];
    newLoans[index] = { ...newLoans[index], [name]: name === 'type' ? value : Number(value) };
    setProfile(prev => ({ ...prev, loans: newLoans }));
  };

  const handleAddLoan = () => {
    setProfile(prev => ({
      ...prev,
      loans: [...prev.loans, { id: `loan-${Date.now()}`, type: 'Personal', totalAmount: 0, outstandingBalance: 0, monthlyPayment: 0 }]
    }));
  };

  const handleRemoveLoan = (id: string) => {
    setProfile(prev => ({
      ...prev,
      loans: prev.loans.filter(loan => loan.id !== id)
    }));
  };


  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-8 m-4 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Your Credit Profile</h2>
          <div className="flex gap-2">
            <button
              onClick={() => {
                const { simulatedBureauProfiles } = require('../constants');
                const randomProfile = simulatedBureauProfiles[Math.floor(Math.random() * simulatedBureauProfiles.length)];
                setProfile({ ...randomProfile, userName: profile.userName || randomProfile.userName });
              }}
              className="flex items-center px-3 py-1.5 bg-amber-100 text-amber-700 text-sm font-bold rounded-lg hover:bg-amber-200 transition-all border border-amber-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Fetch from Bureau (Simulated)
            </button>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        </div>

        <div className="space-y-8">
          <fieldset className="border p-4 rounded-lg">
            <legend className="text-lg font-semibold px-2 text-gray-700">Core Metrics</legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                <input type="text" name="userName" value={profile.userName} onChange={handleProfileChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Credit Score</label>
                <input type="number" name="score" value={profile.score} onChange={handleProfileChange} min="300" max="900" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
                <p className="text-xs text-gray-500 mt-1">Typically ranges from 300 to 900 in India.</p>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Age of Oldest Account (Years)</label>
                <input type="number" name="ageOfOldestAccount" value={profile.ageOfOldestAccount} onChange={handleProfileChange} min="0" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
                <p className="text-xs text-gray-500 mt-1">Longer credit history is generally better.</p>
              </div>
            </div>
          </fieldset>

          <fieldset className="border p-4 rounded-lg">
            <legend className="text-lg font-semibold px-2 text-gray-700">Payment Discipline</legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">On-time Payments</label>
                <input type="number" name="onTime" value={profile.paymentHistory.onTime} onChange={handlePaymentHistoryChange} min="0" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
                <p className="text-xs text-gray-500 mt-1">Total number of payments made on time.</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Late Payments</label>
                <input type="number" name="late" value={profile.paymentHistory.late} onChange={handlePaymentHistoryChange} min="0" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
                <p className="text-xs text-gray-500 mt-1">Total number of payments made past the due date.</p>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Recent Inquiries (Last 2 years)</label>
                <input type="number" name="recentInquiries" value={profile.recentInquiries} onChange={handleProfileChange} min="0" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
                <p className="text-xs text-gray-500 mt-1">Hard inquiries can temporarily lower your score.</p>
              </div>
            </div>
          </fieldset>

          <fieldset className="border p-4 rounded-lg">
            <legend className="text-lg font-semibold px-2 text-gray-700">Credit Accounts</legend>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-md font-semibold text-gray-600">Credit Cards</h3>
                  <button onClick={handleAddCard} className="flex items-center px-3 py-1 bg-indigo-100 text-indigo-700 text-sm font-semibold rounded-lg hover:bg-indigo-200">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                    Add Card
                  </button>
                </div>
                {profile.cards.map((card, index) => (
                  <div key={card.id} className="p-3 bg-gray-50 border rounded-md mb-2 grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                    <div className="md:col-span-3">
                      <label className="block text-xs font-medium text-gray-600 mb-1">Card Name</label>
                      <input type="text" name="name" value={card.name} onChange={e => handleCardChange(index, e)} placeholder="e.g., HDFC Millennia" className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Credit Limit (₹)</label>
                      <input type="number" name="limit" value={card.limit} onChange={e => handleCardChange(index, e)} placeholder="100000" className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Current Balance (₹)</label>
                      <input type="number" name="balance" value={card.balance} onChange={e => handleCardChange(index, e)} placeholder="45000" className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
                    </div>
                    <div className="flex justify-end">
                      <button onClick={() => handleRemoveCard(card.id)} className="text-red-500 hover:text-red-700 p-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-md font-semibold text-gray-600">Loans</h3>
                  <button onClick={handleAddLoan} className="flex items-center px-3 py-1 bg-indigo-100 text-indigo-700 text-sm font-semibold rounded-lg hover:bg-indigo-200">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                    Add Loan
                  </button>
                </div>
                {profile.loans.map((loan, index) => (
                  <div key={loan.id} className="p-3 bg-gray-50 border rounded-md mb-2 grid grid-cols-2 md:grid-cols-5 gap-4 items-end">
                    <div className="col-span-2 md:col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">Loan Type</label>
                      <select name="type" value={loan.type} onChange={e => handleLoanChange(index, e)} className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500">
                        <option>Personal</option><option>Home</option><option>Auto</option><option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Total Amount (₹)</label>
                      <input type="number" name="totalAmount" value={loan.totalAmount} onChange={e => handleLoanChange(index, e)} placeholder="500000" className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Outstanding (₹)</label>
                      <input type="number" name="outstandingBalance" value={loan.outstandingBalance} onChange={e => handleLoanChange(index, e)} placeholder="250000" className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Monthly EMI (₹)</label>
                      <input type="number" name="monthlyPayment" value={loan.monthlyPayment} onChange={e => handleLoanChange(index, e)} placeholder="10000" className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
                    </div>
                    <div className="flex justify-end">
                      <button onClick={() => handleRemoveLoan(loan.id)} className="text-red-500 hover:text-red-700 p-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </fieldset>
        </div>

        <div className="flex justify-end mt-8 space-x-4">
          <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors">Cancel</button>
          <button onClick={handleSave} className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 shadow-sm transition-colors">Save Profile</button>
        </div>
      </div>
    </div>
  );
};

export default CreditProfileForm;
