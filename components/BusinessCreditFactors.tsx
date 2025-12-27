import React from 'react';
import { BusinessCreditProfile } from '../types';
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

const BusinessCreditFactors: React.FC<{ profile: BusinessCreditProfile }> = ({ profile }) => {
    // 1. CIBIL Rank Status
    const getRankStatus = (): 'good' | 'fair' | 'poor' => {
        if (profile.cibilRank <= 4) return 'good';
        if (profile.cibilRank <= 7) return 'fair';
        return 'poor';
    };

    // 2. Payment History Status
    const getPaymentHistoryStatus = (): 'good' | 'fair' | 'poor' => {
        const totalTrades = profile.paymentHistory.onTimeTrades + profile.paymentHistory.lateTrades;
        if (totalTrades === 0) return 'fair'; // Not enough data
        const latePercentage = (profile.paymentHistory.lateTrades / totalTrades) * 100;
        if (latePercentage === 0) return 'good';
        if (latePercentage <= 5) return 'fair';
        return 'poor';
    };

    // 3. Company Age Status
    const getCompanyAgeStatus = (): 'good' | 'fair' | 'poor' => {
        if (profile.companyAgeInYears >= 5) return 'good';
        if (profile.companyAgeInYears >= 3) return 'fair';
        return 'poor';
    };

    // 4. Overdraft Utilization Status
    const totalOdBalance = profile.overdraftAccounts.reduce((sum, acc) => sum + acc.balance, 0);
    const totalOdLimit = profile.overdraftAccounts.reduce((sum, acc) => sum + acc.limit, 1); // Avoid division by zero
    const utilization = Math.round((totalOdBalance / totalOdLimit) * 100);

    const getUtilizationStatus = (): 'good' | 'fair' | 'poor' => {
        if (utilization <= 70) return 'good';
        if (utilization <= 90) return 'fair';
        return 'poor';
    };


  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <FactorItem
        title="CIBIL Rank"
        value={`${profile.cibilRank} / 10`}
        status={getRankStatus()}
        explanation="Lower rank is better. Lenders prefer a rank of 1-4."
      />
      <FactorItem
        title="Overdraft Utilization"
        value={`${utilization}%`}
        status={getUtilizationStatus()}
        explanation="High utilization can signal cash flow stress to lenders."
      />
      <FactorItem
        title="Payment History"
        value={`${profile.paymentHistory.lateTrades} Late`}
        status={getPaymentHistoryStatus()}
        explanation="On-time payments to suppliers are crucial for your rank."
      />
      <FactorItem
        title="Company Age"
        value={`${profile.companyAgeInYears} years`}
        status={getCompanyAgeStatus()}
        explanation="Lenders see a longer business history as a sign of stability."
      />
    </div>
  );
};

export default BusinessCreditFactors;
