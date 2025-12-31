import React, { useState } from 'react';
import { BusinessCreditProfile } from '../types';
import { CreditCardIcon, BanknotesIcon } from './icons';
import { PieChart, Pie, Cell, ResponsiveContainer, Label } from 'recharts';
import BusinessCreditFactors from './BusinessCreditFactors';
import ProfileSnapshot from './ProfileSnapshot';
import DashboardEnhancements from './DashboardEnhancements';
import ImprovementPlan from './ImprovementPlan';
import CreditSimulator from './CreditSimulator';
import { sampleImprovementActions } from '../constants';

// --- Sub-components for MSME Dashboard ---

const CibilRankGauge: React.FC<{ rank: number }> = ({ rank }) => {
  const rankData = [
    { name: 'Rank', value: 10 - rank }, // Inverted: lower rank is better
    { name: 'Remaining', value: rank },
  ];
  const getColor = (r: number) => {
    if (r <= 4) return '#10B981'; // Green
    if (r <= 7) return '#F59E0B'; // Amber
    return '#EF4444'; // Red
  };
  const color = getColor(rank);

  return (
    <div className="w-full h-[200px]">
      <ResponsiveContainer width="100%" height="100%" minHeight={200}>
        <PieChart>
          <Pie
            data={rankData}
            cx="50%"
            cy="50%"
            startAngle={180}
            endAngle={0}
            innerRadius={60}
            outerRadius={80}
            dataKey="value"
          >
            <Cell fill={color} />
            <Cell fill="#E5E7EB" />
            <Label
              value={rank}
              position="center"
              fill={color}
              className="text-4xl font-bold"
              dy={-10}
            />
            <Label
              value="CIBIL Rank"
              position="center"
              fill="#6B7280"
              className="text-sm"
              dy={15}
            />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

const MsmeAccountsSummary: React.FC<{ profile: BusinessCreditProfile }> = ({ profile }) => (
  <div className="space-y-6">
    <div>
      <h3 className="text-lg font-semibold text-gray-700 mb-3 flex items-center">
        <CreditCardIcon className="w-6 h-6 mr-2 text-indigo-600" />
        Overdraft & Cash Credit
      </h3>
      {profile.overdraftAccounts.length > 0 ? profile.overdraftAccounts.map(acc => {
        const utilization = acc.limit > 0 ? Math.round((acc.balance / acc.limit) * 100) : 0;
        const utilizationColor = utilization > 90 ? 'bg-red-500' : utilization > 70 ? 'bg-yellow-500' : 'bg-green-500';
        return (
          <div key={acc.id} className="p-4 bg-gray-50 rounded-lg mb-4">
            <div className="flex justify-between items-center mb-2">
              <p className="font-semibold">{acc.bankName}</p>
              <p className="text-sm font-medium text-gray-600">
                Util: <span className={`${utilizationColor.replace('bg-', 'text-')}`}>{utilization}%</span>
              </p>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div className={`${utilizationColor} h-2.5 rounded-full`}
                style={{ width: `${utilization > 100 ? 100 : utilization}%` }}></div>
            </div>
            <div className="flex justify-between items-center mt-3 text-sm">
              <div>
                <p className="text-gray-500 text-xs mb-0.5">Used</p>
                <p className="font-semibold text-gray-800 text-base">₹{acc.balance.toLocaleString('en-IN')}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-500 text-xs mb-0.5">Limit</p>
                <p className="font-semibold text-gray-800 text-base">₹{acc.limit.toLocaleString('en-IN')}</p>
              </div>
            </div>
          </div>
        );
      }) : <p className="text-sm text-gray-500">No overdraft accounts found.</p>}
    </div>
    <div>
      <h3 className="text-lg font-semibold text-gray-700 mb-3 flex items-center">
        <BanknotesIcon className="w-6 h-6 mr-2 text-indigo-600" />
        Term Loans
      </h3>
      {profile.termLoans.length > 0 ? profile.termLoans.map(loan => {
        const paidPercentage = loan.totalAmount > 0 ? Math.round(((loan.totalAmount - loan.outstandingBalance) / loan.totalAmount) * 100) : 0;
        return (
          <div key={loan.id} className="p-4 bg-gray-50 rounded-lg mb-4">
            <div className="flex justify-between items-center mb-2">
              <p className="font-semibold">{loan.bankName}</p>
              <p className="text-sm font-medium text-gray-600">
                Paid: <span className="text-green-600">{paidPercentage}%</span>
              </p>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div className="bg-green-500 h-2.5 rounded-full" style={{ width: `${paidPercentage}%` }}></div>
            </div>
            <div className="flex justify-between items-center mt-3 text-sm">
              <div>
                <p className="text-gray-500 text-xs mb-0.5">Outstanding</p>
                <p className="font-semibold text-gray-800 text-base">₹{loan.outstandingBalance.toLocaleString('en-IN')}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-500 text-xs mb-0.5">Total Amount</p>
                <p className="font-semibold text-gray-800 text-base">₹{loan.totalAmount.toLocaleString('en-IN')}</p>
              </div>
            </div>
          </div>
        );
      }) : <p className="text-sm text-gray-500">No term loans found.</p>}
    </div>
  </div>
);


// --- Main MSME Dashboard Component ---

interface MsmeDashboardProps {
  profile: BusinessCreditProfile;
}

const MsmeDashboard: React.FC<MsmeDashboardProps> = ({ profile }) => {
  const [isSnapshotOpen, setIsSnapshotOpen] = useState(false);

  const getGrade = (rank: number) => {
    if (rank <= 2) return { label: 'A+', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' };
    if (rank <= 4) return { label: 'A', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' };
    if (rank <= 6) return { label: 'B', color: 'text-lime-600', bg: 'bg-lime-50', border: 'border-lime-200' };
    if (rank <= 8) return { label: 'C', color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200' };
    return { label: 'D', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' };
  };

  const grade = getGrade(profile.cibilRank);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 bg-white p-6 rounded-2xl shadow-lg flex flex-col items-center justify-center relative overflow-hidden">
          <div className={`absolute top-4 right-4 px-3 py-1 rounded-full border ${grade.bg} ${grade.color} ${grade.border} text-xs font-black tracking-widest`}>
            GRADE {grade.label}
          </div>
          <h2 className="text-lg font-semibold text-gray-700 mb-2">Commercial Credit Rank</h2>
          <CibilRankGauge rank={profile.cibilRank} />
          <button
            onClick={() => setIsSnapshotOpen(true)}
            className="mt-4 w-full text-center px-4 py-2 bg-indigo-100 text-indigo-700 font-semibold text-sm rounded-lg hover:bg-indigo-200 transition"
          >
            View Profile Snapshot
          </button>
        </div>
        <div className="md:col-span-2 bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Key Business Credit Factors</h2>
          <BusinessCreditFactors profile={profile} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ImprovementPlan actions={sampleImprovementActions} />
        <CreditSimulator currentScore={profile.cibilScore} />
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Commercial Accounts Overview</h2>
        <MsmeAccountsSummary profile={profile} />
      </div>

      <DashboardEnhancements profile={profile} profileType="business" />

      {isSnapshotOpen && (
        <ProfileSnapshot
          isOpen={isSnapshotOpen}
          onClose={() => setIsSnapshotOpen(false)}
          profile={profile}
        />
      )}
    </div>
  );
};

export default MsmeDashboard;