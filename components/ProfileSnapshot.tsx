import React, { useState, useEffect, useMemo } from 'react';
import { CreditProfile, BusinessCreditProfile } from '../types';
import { generateProfileSnapshotSummary } from '../services/geminiService';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { SparklesIcon } from './icons';

interface ProfileSnapshotProps {
  isOpen: boolean;
  onClose: () => void;
  profile: CreditProfile | BusinessCreditProfile;
}

const ProfileSnapshot: React.FC<ProfileSnapshotProps> = ({ isOpen, onClose, profile }) => {
  const [summary, setSummary] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const isBusiness = 'cibilRank' in profile;
  const profileType = isBusiness ? 'business' : 'personal';

  useEffect(() => {
    const fetchSummary = async () => {
      if (isOpen) {
        setIsLoading(true);
        try {
          const result = await generateProfileSnapshotSummary(profile, profileType);
          setSummary(result);
        } catch (error) {
          console.error("Failed to generate snapshot summary:", error);
          setSummary("Could not load AI summary. Please check your connection.");
        } finally {
          setIsLoading(false);
        }
      }
    };
    fetchSummary();
  }, [isOpen, profile, profileType]);

  const accountData = useMemo(() => {
    if (isBusiness) {
        const p = profile as BusinessCreditProfile;
        return [
            { name: 'Overdrafts', value: p.overdraftAccounts.length },
            { name: 'Term Loans', value: p.termLoans.length },
        ];
    }
    const p = profile as CreditProfile;
    return [
        { name: 'Credit Cards', value: p.cards.length },
        { name: 'Loans', value: p.loans.length },
    ];
  }, [profile, isBusiness]);
  
  const hasAccountData = useMemo(() => accountData.some(item => item.value > 0), [accountData]);

  const personalMetrics = useMemo(() => {
    if (isBusiness) return null;
    const p = profile as CreditProfile;
    const totalCardLimit = p.cards.reduce((sum, card) => sum + card.limit, 1);
    const totalCardBalance = p.cards.reduce((sum, card) => sum + card.balance, 0);
    const utilization = Math.round((totalCardBalance / totalCardLimit) * 100);
    return {
      'Payment History': `${p.paymentHistory.onTime} On-time, ${p.paymentHistory.late} Late`,
      'Credit Utilization': `${utilization}%`,
      'Credit Age': `${p.ageOfOldestAccount} years`,
      'Recent Inquiries': p.recentInquiries,
      'Total Accounts': p.cards.length + p.loans.length,
    };
  }, [profile, isBusiness]);

  const businessMetrics = useMemo(() => {
    if (!isBusiness) return null;
    const p = profile as BusinessCreditProfile;
    const totalOdLimit = p.overdraftAccounts.reduce((sum, acc) => sum + acc.limit, 1);
    const totalOdBalance = p.overdraftAccounts.reduce((sum, acc) => sum + acc.balance, 0);
    const utilization = Math.round((totalOdBalance / totalOdLimit) * 100);
    return {
      'Payment History': `${p.paymentHistory.onTimeTrades} On-time, ${p.paymentHistory.lateTrades} Late`,
      'Overdraft Utilization': `${utilization}%`,
      'Company Age': `${p.companyAgeInYears} years`,
      'Recent Inquiries': p.recentInquiries,
      'Total Accounts': p.overdraftAccounts.length + p.termLoans.length,
    };
  }, [profile, isBusiness]);

  const metrics = isBusiness ? businessMetrics : personalMetrics;
  
  const COLORS = ['#4F46E5', '#10B981']; // Indigo, Green

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        <header className="flex justify-between items-center p-6 border-b">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Profile Snapshot</h2>
            <p className="text-sm text-gray-500">
                {isBusiness ? (profile as BusinessCreditProfile).cibilRank + ' / 10 CIBIL Rank' : (profile as CreditProfile).score + ' CIBIL Score'}
            </p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </header>

        <main className="p-6 overflow-y-auto flex-grow">
          <div className="bg-indigo-50 border border-indigo-200 text-indigo-900 p-4 rounded-lg mb-6">
            <h3 className="font-bold text-md mb-2 flex items-center">
                <SparklesIcon className="w-5 h-5 mr-2 text-indigo-600"/>
                AI Summary
            </h3>
            {isLoading ? (
                <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-indigo-600"></div>
                    <p className="text-sm">Generating insights...</p>
                </div>
            ) : (
                <p className="text-sm">{summary}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-bold text-gray-800 mb-3">Key Metrics</h3>
                <div className="space-y-2">
                    {metrics && Object.entries(metrics).map(([key, value]) => (
                        <div key={key} className="flex justify-between items-center text-sm">
                            <span className="text-gray-600">{key}</span>
                            <span className="font-semibold text-gray-900">{value}</span>
                        </div>
                    ))}
                </div>
            </div>
             <div className="bg-gray-50 p-4 rounded-lg flex flex-col items-center">
                <h3 className="font-bold text-gray-800 mb-2">Account Mix</h3>
                <div className="w-full h-[150px] flex items-center justify-center">
                    {!hasAccountData ? (
                        <p className="text-sm text-gray-500">No accounts to display.</p>
                    ) : (
                        <ResponsiveContainer width="100%" height="100%" minHeight={150}>
                            <PieChart>
                                <Pie data={accountData.filter(d => d.value > 0)} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={40} outerRadius={60} paddingAngle={5}>
                                    {accountData.filter(d => d.value > 0).map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                                </Pie>
                                <Tooltip />
                                <Legend iconSize={10} />
                            </PieChart>
                        </ResponsiveContainer>
                    )}
                </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ProfileSnapshot;