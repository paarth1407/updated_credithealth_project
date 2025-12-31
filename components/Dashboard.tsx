import React, { useState } from 'react';
import { CreditProfile } from '../types';
import CreditScoreGauge from './CreditScoreGauge';
import CreditFactors from './CreditFactors';
import AccountsSummary from './AccountsSummary';
import ProfileSnapshot from './ProfileSnapshot';
import DashboardEnhancements from './DashboardEnhancements';
import ImprovementPlan from './ImprovementPlan';
import CreditSimulator from './CreditSimulator';
import { sampleImprovementActions } from '../constants';

interface DashboardProps {
  profile: CreditProfile;
}

const Dashboard: React.FC<DashboardProps> = ({ profile }) => {
  const [isSnapshotOpen, setIsSnapshotOpen] = useState(false);

  const getGrade = (score: number) => {
    if (score >= 800) return { label: 'A+', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' };
    if (score >= 750) return { label: 'A', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' };
    if (score >= 700) return { label: 'B', color: 'text-lime-600', bg: 'bg-lime-50', border: 'border-lime-200' };
    if (score >= 650) return { label: 'C', color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200' };
    return { label: 'D', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' };
  };

  const grade = getGrade(profile.score);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 bg-white p-6 rounded-2xl shadow-lg flex flex-col items-center justify-center relative overflow-hidden">
          <div className={`absolute top-4 right-4 px-3 py-1 rounded-full border ${grade.bg} ${grade.color} ${grade.border} text-xs font-black tracking-widest`}>
            GRADE {grade.label}
          </div>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ImprovementPlan actions={sampleImprovementActions} />
        <CreditSimulator currentScore={profile.score} />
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