import React, { useState, useMemo, useEffect } from 'react';
import { CreditProfile, BusinessCreditProfile, LenderInfo, LoanCategory } from '../types';
import { lenderDatabase } from '../constants';
import { InformationCircleIcon, SparklesIcon } from './icons';
import Chatbot from './Chatbot';

interface LoanDiscoveryProps {
  isOpen: boolean;
  onClose: () => void;
  personalProfile: CreditProfile | null;
  businessProfile?: BusinessCreditProfile;
}

const LoanEligibilityMeter: React.FC<{ score: number }> = ({ score }) => {
    const getStatus = (s: number) => {
        if (s >= 75) return { label: 'High', color: 'bg-green-500', width: `${s}%` };
        if (s >= 50) return { label: 'Medium', color: 'bg-yellow-500', width: `${s}%` };
        return { label: 'Low', color: 'bg-red-500', width: `${s}%` };
    };
    const status = getStatus(score);
    return (
        <div>
            <div className="flex justify-between mb-1">
                <span className="text-base font-medium text-gray-700">Loan Readiness</span>
                <span className={`text-sm font-medium ${status.color.replace('bg-', 'text-')}`}>{status.label}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
                <div className={`${status.color} h-4 rounded-full`} style={{ width: status.width }}></div>
            </div>
        </div>
    );
};

const LenderCard: React.FC<{ lender: LenderInfo }> = ({ lender }) => (
    <div className="bg-white border rounded-lg p-4 flex flex-col items-start h-full">
        <div className="flex items-center mb-3 w-full">
            <img src={lender.logoUrl} alt={`${lender.name} logo`} className="w-10 h-10 mr-3 object-contain" />
            <h3 className="font-bold text-gray-800">{lender.name}</h3>
        </div>
        <p className="text-sm text-gray-600 flex-grow">{lender.description}</p>
        <a 
            href={lender.websiteUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="mt-4 w-full text-center px-4 py-2 bg-indigo-600 text-white font-semibold text-sm rounded-lg hover:bg-indigo-700 transition"
        >
            Learn More on Their Site <span className="text-xs">&#x2197;</span>
        </a>
    </div>
);


const LoanDiscovery: React.FC<LoanDiscoveryProps> = ({ isOpen, onClose, personalProfile, businessProfile }) => {
  const isBusinessView = !!businessProfile;
  const [activeTab, setActiveTab] = useState<LoanCategory>(isBusinessView ? 'WorkingCapital' : 'Personal');
  const [isExplanationVisible, setIsExplanationVisible] = useState(false);
  
  useEffect(() => {
    setActiveTab(isBusinessView ? 'WorkingCapital' : 'Personal');
  }, [isBusinessView]);

  const userReadinessScore = useMemo(() => {
    if (isBusinessView && businessProfile) {
        return Math.max(0, (10 - businessProfile.cibilRank) * 10);
    }
    if (!isBusinessView && personalProfile) {
        return Math.round((personalProfile.score / 900) * 100);
    }
    return 30; // Default low score
  }, [personalProfile, businessProfile, isBusinessView]);

  const filteredLenders = useMemo(() => {
    const userType = isBusinessView ? 'MSME' : 'Individual';
    return lenderDatabase.filter(lender => 
        (lender.loanCategory === activeTab) &&
        (lender.eligibleUser === 'Any' || lender.eligibleUser === userType)
    );
  }, [activeTab, isBusinessView]);


  if (!isOpen) return null;
  
  const tabClass = (tabName: LoanCategory) => 
    `${activeTab === tabName ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm disabled:text-gray-300 disabled:hover:border-transparent`;

  const currentProfile = isBusinessView ? businessProfile : personalProfile;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-50 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        <header className="flex justify-between items-center p-6 border-b bg-white rounded-t-2xl">
            <h2 className="text-2xl font-bold text-gray-800">Loan Discovery & Guidance</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
        </header>

        <main className="p-6 overflow-y-auto flex-grow">
            <div className="bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800 p-4 rounded-r-lg mb-6" role="alert">
                <p className="font-bold">Important Disclaimer</p>
                <p className="text-sm">This is an educational tool. All information is an estimate based on your profile. We are not a lender and do not guarantee loan approval.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-lg text-gray-800">Your Estimated Loan Readiness</h3>
                      <button onClick={() => setIsExplanationVisible(!isExplanationVisible)} className="text-gray-400 hover:text-indigo-600 transition" aria-label="Show explanation">
                          <InformationCircleIcon className="w-6 h-6" />
                      </button>
                    </div>
                    <LoanEligibilityMeter score={userReadinessScore} />
                    {isExplanationVisible && (
                        <div className="mt-4 p-3 bg-indigo-50 rounded-lg text-sm text-indigo-800 border border-indigo-200">
                            <h4 className="font-bold mb-2">How is this calculated?</h4>
                            {isBusinessView && businessProfile ? (
                                <ul className="list-disc list-inside space-y-1">
                                    <li><strong>CIBIL Rank ({businessProfile.cibilRank}/10):</strong> The most critical factor. A rank of 4 or lower is strong.</li>
                                    <li><strong>Company Age ({businessProfile.companyAgeInYears} years):</strong> Lenders prefer established businesses (typically 3+ years).</li>
                                    <li><strong>Overdraft Utilization:</strong> High usage can indicate cash flow stress.</li>
                                    <li><strong>Payment History:</strong> Late payments on trade lines are a major red flag.</li>
                                </ul>
                            ) : personalProfile && (
                                <ul className="list-disc list-inside space-y-1">
                                    <li><strong>CIBIL Score ({personalProfile.score}/900):</strong> The primary factor. Scores above 750 are excellent.</li>
                                    <li><strong>Credit Utilization:</strong> Keeping card balances below 30% of the limit is crucial.</li>
                                    <li><strong>Payment History:</strong> Even one late payment can significantly impact your score.</li>
                                    <li><strong>Credit Age:</strong> A longer history of responsible credit use is positive.</li>
                                </ul>
                            )}
                        </div>
                    )}
                </div>
                 <div className="bg-white p-6 rounded-lg shadow flex flex-col">
                    {currentProfile && (
                        <Chatbot
                            profile={currentProfile}
                            profileType={isBusinessView ? 'business' : 'personal'}
                            title="AI-Powered Guidance"
                            titleIcon={<SparklesIcon className="w-6 h-6 mr-2 text-indigo-600"/>}
                            initialMessage="I can help you prepare for a loan. Ask me things like 'Am I ready for a loan?' or 'How can I improve my chances?'"
                        />
                    )}
                </div>
            </div>

            <div>
                <h3 className="font-bold text-xl mb-4 text-gray-800">Discover Loan Options</h3>
                <div className="border-b border-gray-200 mb-4">
                    <nav className="-mb-px flex space-x-2 md:space-x-6 overflow-x-auto" aria-label="Tabs">
                        <button onClick={() => setActiveTab('Personal')} disabled={isBusinessView} className={tabClass('Personal')}>
                            Personal Loans
                        </button>
                        <button onClick={() => setActiveTab('WorkingCapital')} disabled={!isBusinessView} className={tabClass('WorkingCapital')}>
                           Working Capital
                        </button>
                        <button onClick={() => setActiveTab('TermLoan')} disabled={!isBusinessView} className={tabClass('TermLoan')}>
                           Term Loans
                        </button>
                        <button onClick={() => setActiveTab('GovtScheme')} disabled={!isBusinessView} className={tabClass('GovtScheme')}>
                            Govt. Schemes
                        </button>
                    </nav>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredLenders.length > 0 ? filteredLenders.map(lender => (
                        <LenderCard key={lender.name} lender={lender} />
                    )) : (
                        <p className="text-gray-500 md:col-span-3 text-center py-8">No specific lenders match this category for your profile type. Explore other options!</p>
                    )}
                </div>
            </div>
        </main>
      </div>
    </div>
  );
};

export default LoanDiscovery;