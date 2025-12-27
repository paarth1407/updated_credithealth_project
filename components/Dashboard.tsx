
import React, { useState } from 'react';
import { CreditProfile } from '../types';
import CreditScoreGauge from './CreditScoreGauge';
import CreditFactors from './CreditFactors';
import AccountsSummary from './AccountsSummary';
import ProfileSnapshot from './ProfileSnapshot';
import DashboardEnhancements from './DashboardEnhancements';

interface DashboardProps {
  profile: CreditProfile;
}

const Dashboard: React.FC<DashboardProps> = ({ profile }) => {
  const [isSnapshotOpen, setIsSnapshotOpen] = useState(false);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 bg-white p-6 rounded-2xl shadow-lg flex flex-col items-center justify-center">
           <h2 className="text-lg font-semibold text-gray-700 mb-2">Your Credit Score</h2>
          <CreditScoreGauge score={profile.score} />
          <button 
            onClick={() => setIsSnapshotOpen(true)}
            className="mt-4 w-full text-center px-4 py-2 bg-indigo-100 text-indigo-700 font-semibold text-sm rounded-lg hover:bg-indigo-200 transition"
          >
            View Profile Snapshot
          </button>
        </div>
        <div className="md:col-span-2 bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Key Credit Factors</h2>
          <CreditFactors profile={profile} />
        </div>
      </div>
      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Accounts Overview</h2>
        <AccountsSummary profile={profile} />
      </div>

      <DashboardEnhancements profile={profile} profileType="personal" />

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

export default Dashboard;