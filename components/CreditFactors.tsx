
import React from 'react';
import { CreditProfile } from '../types';
import { CheckCircleIcon, ExclamationCircleIcon, InformationCircleIcon } from './icons';

interface FactorProps {
  title: string;
  value: string;
  status: 'good' | 'fair' | 'poor';
  explanation: string;
}

const FactorItem: React.FC<FactorProps> = ({ title, value, status, explanation }) => {
  const statusConfig = {
    good: { icon: <CheckCircleIcon className="w-6 h-6 text-green-500" />, color: 'text-green-600', bgColor: 'bg-green-100' },
    fair: { icon: <InformationCircleIcon className="w-6 h-6 text-yellow-500" />, color: 'text-yellow-600', bgColor: 'bg-yellow-100' },
    poor: { icon: <ExclamationCircleIcon className="w-6 h-6 text-red-500" />, color: 'text-red-600', bgColor: 'bg-red-100' },
  };

  const { icon, color, bgColor } = statusConfig[status];

  return (
    <div className={`p-4 rounded-lg flex items-start space-x-4 ${bgColor}`}>
      <div className="flex-shrink-0">{icon}</div>
      <div>
        <p className="font-semibold text-gray-800">{title}</p>
        <p className={`font-bold text-lg ${color}`}>{value}</p>
        <p className="text-sm text-gray-600">{explanation}</p>
      </div>
    </div>
  );
};

const CreditFactors: React.FC<{ profile: CreditProfile }> = ({ profile }) => {
  const totalCardsBalance = profile.cards.reduce((sum, card) => sum + card.balance, 0);
  const totalCardsLimit = profile.cards.reduce((sum, card) => sum + card.limit, 1);
  const utilization = Math.round((totalCardsBalance / totalCardsLimit) * 100);

  const getUtilizationStatus = (): 'good' | 'fair' | 'poor' => {
    if (utilization <= 30) return 'good';
    if (utilization <= 50) return 'fair';
    return 'poor';
  };
  
  const getPaymentHistoryStatus = (): 'good' | 'fair' | 'poor' => {
    const totalPayments = profile.paymentHistory.onTime + profile.paymentHistory.late;
    if (totalPayments === 0) return 'fair';
    const latePercentage = (profile.paymentHistory.late / totalPayments) * 100;
    if (latePercentage === 0) return 'good';
    if (latePercentage <= 5) return 'fair';
    return 'poor';
  };
  
  const getCreditAgeStatus = (): 'good' | 'fair' | 'poor' => {
    if (profile.ageOfOldestAccount >= 7) return 'good';
    if (profile.ageOfOldestAccount >= 3) return 'fair';
    return 'poor';
  };

  const getInquiriesStatus = (): 'good' | 'fair' | 'poor' => {
    if (profile.recentInquiries <= 2) return 'good';
    if (profile.recentInquiries <= 5) return 'fair';
    return 'poor';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <FactorItem
        title="Payment History"
        value={`${profile.paymentHistory.onTime} On-time`}
        status={getPaymentHistoryStatus()}
        explanation="Timely payments have a high impact on your score."
      />
      <FactorItem
        title="Credit Utilization"
        value={`${utilization}%`}
        status={getUtilizationStatus()}
        explanation="Keeping your balance low compared to your limit is key."
      />
      <FactorItem
        title="Credit Age"
        value={`${profile.ageOfOldestAccount} years`}
        status={getCreditAgeStatus()}
        explanation="A longer credit history generally improves your score."
      />
      <FactorItem
        title="Recent Inquiries"
        value={`${profile.recentInquiries} inquiries`}
        status={getInquiriesStatus()}
        explanation="Too many recent credit applications can lower your score."
      />
    </div>
  );
};

export default CreditFactors;
