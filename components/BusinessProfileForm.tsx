
import React, { useState } from 'react';
import { BusinessCreditProfile, BusinessProfile } from '../types';

// Helper function to generate randomized initial data for a new profile
const generateInitialData = (): [BusinessProfile, BusinessCreditProfile] => {
  const businessId = `biz-${Date.now()}`;

  const randomDetails: BusinessProfile = {
    businessId,
    businessName: '',
    businessType: 'pvtLtd',
    pan: '',
    gstin: '',
  };

  const odLimit = (Math.floor(Math.random() * 10) + 2) * 100000; // 2L to 12L
  const loanAmount = (Math.floor(Math.random() * 25) + 5) * 100000; // 5L to 30L

  const randomCredit: BusinessCreditProfile = {
    businessId,
    cibilRank: Math.floor(Math.random() * 6) + 3, // Realistic rank between 3 and 8
    cibilScore: Math.floor(Math.random() * 201) + 650, // 650-850
    paymentHistory: { onTimeTrades: Math.floor(Math.random() * 100) + 20, lateTrades: Math.floor(Math.random() * 5) },
    companyAgeInYears: Math.floor(Math.random() * 9) + 2, // 2-10 years
    recentInquiries: Math.floor(Math.random() * 4),
    overdraftAccounts: [
      { id: `od-${Date.now()}`, bankName: 'Sample Bank A', limit: odLimit, balance: Math.round(odLimit * (Math.random() * 0.35 + 0.6)) } // 60-95% utilization
    ],
    termLoans: [
      { id: `loan-${Date.now()}`, bankName: 'Sample Bank B', totalAmount: loanAmount, outstandingBalance: Math.round(loanAmount * (Math.random() * 0.4 + 0.3)) } // 30-70% paid off
    ]
  };

  return [randomDetails, randomCredit];
};


interface BusinessProfileFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (creditProfile: BusinessCreditProfile, details: BusinessProfile) => void;
}

const BusinessProfileForm: React.FC<BusinessProfileFormProps> = ({ isOpen, onClose, onSave }) => {
  const [initialData] = useState(generateInitialData());
  const [details, setDetails] = useState<BusinessProfile>(initialData[0]);
  const [credit, setCredit] = useState<BusinessCreditProfile>(initialData[1]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave({ ...credit, businessId: details.businessId }, details);
  };

  const handleDetailsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setDetails(prev => ({ ...prev, [name]: value as BusinessProfile['businessType'] }));
  };

  const handleCreditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredit(prev => ({ ...prev, [name]: Number(value) }));
  };

  // Overdraft Handlers
  const handleOdChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const newOds = [...credit.overdraftAccounts];
    newOds[index] = { ...newOds[index], [name]: name === 'bankName' ? value : Number(value) };
    setCredit(prev => ({ ...prev, overdraftAccounts: newOds }));
  };
  const handleAddOd = () => setCredit(prev => ({ ...prev, overdraftAccounts: [...prev.overdraftAccounts, { id: `od-${Date.now()}`, bankName: '', limit: 0, balance: 0 }] }));
  const handleRemoveOd = (id: string) => setCredit(prev => ({ ...prev, overdraftAccounts: prev.overdraftAccounts.filter(od => od.id !== id) }));

  // Term Loan Handlers
  const handleLoanChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const newLoans = [...credit.termLoans];
    newLoans[index] = { ...newLoans[index], [name]: name === 'bankName' ? value : Number(value) };
    setCredit(prev => ({ ...prev, termLoans: newLoans }));
  };
  const handleAddLoan = () => setCredit(prev => ({ ...prev, termLoans: [...prev.termLoans, { id: `loan-${Date.now()}`, bankName: '', totalAmount: 0, outstandingBalance: 0 }] }));
  const handleRemoveLoan = (id: string) => setCredit(prev => ({ ...prev, termLoans: prev.termLoans.filter(loan => loan.id !== id) }));


  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-8 m-4 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Create Your Business Profile</h2>
          <div className="flex gap-2">
            <button
              onClick={() => {
                const { simulatedBusinessBureauProfiles } = require('../constants');
                const randomData = simulatedBusinessBureauProfiles[Math.floor(Math.random() * simulatedBusinessBureauProfiles.length)];
                setDetails({ ...randomData.details, businessName: details.businessName || randomData.details.businessName });
                setCredit(randomData.credit);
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

        <div className="bg-blue-50 border-l-4 border-blue-400 text-blue-800 p-4 rounded-r-lg mb-6">
          <h3 className="font-bold">What is a Business Credit Profile?</h3>
          <p className="text-sm mt-1">Just like your personal CIBIL score, your business has its own credit report (Commercial CIBIL Report). Lenders use this to check your company's financial health, payment history, and ability to handle debt. A strong profile makes it easier to get business loans, better credit terms, and builds trust with partners.</p>
        </div>

        <div className="space-y-8">
          <fieldset className="border p-4 rounded-lg">
            <legend className="text-lg font-semibold px-2 text-gray-700">Business Details</legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Business Name</label>
                <input type="text" name="businessName" value={details.businessName} onChange={handleDetailsChange} placeholder="e.g., Acme Innovations Pvt. Ltd." className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
              </div>

              <div className="md:col-span-1">
                <label htmlFor="businessType" className="block text-sm font-medium text-gray-700">Business Type</label>
                <select
                  id="businessType"
                  name="businessType"
                  value={details.businessType}
                  onChange={handleDetailsChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                >
                  <option value="soleProprietor">Sole Proprietorship</option>
                  <option value="partnership">Partnership</option>
                  <option value="pvtLtd">Private Limited</option>
                  <option value="llp">LLP</option>
                </select>
              </div>

              <div className="md:col-span-1">
                <label className="block text-sm font-medium text-gray-700">Company PAN</label>
                <input type="text" name="pan" value={details.pan} onChange={handleDetailsChange} placeholder="ABCDE1234F" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
              </div>
            </div>
          </fieldset>

          <fieldset className="border p-4 rounded-lg">
            <legend className="text-lg font-semibold px-2 text-gray-700">Commercial Credit</legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">CIBIL Rank (1-10)</label>
                <input type="number" name="cibilRank" value={credit.cibilRank} onChange={handleCreditChange} min="1" max="10" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Company Age (Years)</label>
                <input type="number" name="companyAgeInYears" value={credit.companyAgeInYears} onChange={handleCreditChange} min="0" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
              </div>
            </div>
          </fieldset>

          <fieldset className="border p-4 rounded-lg">
            <legend className="text-lg font-semibold px-2 text-gray-700">Business Accounts (Sample Data)</legend>

            {/* Overdrafts */}
            <div className="space-y-2">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-md font-semibold text-gray-600">Overdraft / Cash Credit</h3>
                <button onClick={handleAddOd} className="text-sm font-semibold text-indigo-600 hover:text-indigo-800">+ Add</button>
              </div>
              <div className="hidden md:grid grid-cols-4 gap-2 items-center px-1 text-xs font-medium text-gray-500">
                <div className="col-span-2">Bank Name</div>
                <div>Credit Limit (₹)</div>
                <div>Current Balance (₹)</div>
              </div>
              {credit.overdraftAccounts.map((od, index) => (
                <div key={od.id} className="grid grid-cols-1 md:grid-cols-4 gap-2 items-center">
                  <input type="text" name="bankName" value={od.bankName} onChange={e => handleOdChange(index, e)} placeholder="Bank Name" className="col-span-2 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
                  <input type="number" name="limit" value={od.limit} onChange={e => handleOdChange(index, e)} placeholder="Limit" className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
                  <input type="number" name="balance" value={od.balance} onChange={e => handleOdChange(index, e)} placeholder="Balance" className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
                </div>
              ))}
            </div>

            <div className="border-t my-6"></div>

            {/* Term Loans */}
            <div className="space-y-2">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-md font-semibold text-gray-600">Term Loans</h3>
                <button onClick={handleAddLoan} className="text-sm font-semibold text-indigo-600 hover:text-indigo-800">+ Add</button>
              </div>
              <div className="hidden md:grid grid-cols-4 gap-2 items-center px-1 text-xs font-medium text-gray-500">
                <div className="col-span-2">Bank Name</div>
                <div>Total Amount (₹)</div>
                <div>Outstanding (₹)</div>
              </div>
              {credit.termLoans.map((loan, index) => (
                <div key={loan.id} className="grid grid-cols-1 md:grid-cols-4 gap-2 items-center">
                  <input type="text" name="bankName" value={loan.bankName} onChange={e => handleLoanChange(index, e)} placeholder="Bank Name" className="col-span-2 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
                  <input type="number" name="totalAmount" value={loan.totalAmount} onChange={e => handleLoanChange(index, e)} placeholder="Total Amount" className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
                  <input type="number" name="outstandingBalance" value={loan.outstandingBalance} onChange={e => handleLoanChange(index, e)} placeholder="Outstanding" className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
                </div>
              ))}
            </div>

          </fieldset>
        </div>

        <div className="flex justify-end mt-8 space-x-4">
          <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">Cancel</button>
          <button onClick={handleSave} className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700">Save Business Profile</button>
        </div>
      </div>
    </div>
  );
};

export default BusinessProfileForm;
