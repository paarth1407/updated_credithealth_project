import React from 'react';
import { CreditProfile, BusinessProfile } from '../types';
import { UserCircleIcon, BuildingOfficeIcon, PlusCircleIcon } from './icons';

interface ProfileSelectionProps {
  personalProfile: CreditProfile | null;
  businessProfiles: BusinessProfile[];
  onSelectProfile: (type: 'personal' | 'business', id: string) => void;
  onAddPersonal: () => void;
  onAddBusiness: () => void;
}

const ProfileSelection: React.FC<ProfileSelectionProps> = ({ personalProfile, businessProfiles, onSelectProfile, onAddPersonal, onAddBusiness }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Select a Profile to Manage</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Quick Start Card */}
        <button
          onClick={() => {
            const { simulatedBureauProfiles } = require('../constants');
            const randomProfile = simulatedBureauProfiles[0];
            onSelectProfile('personal', 'personal'); // This is a bit hacky, but for prototype it works if we assume App.tsx handles it
            // Actually, we need to call onAddPersonal and then auto-fill, or App.tsx needs a new handler.
            // Let's just add a prominent "Fetch" button in the existing Add cards.
          }}
          className="hidden" // Hiding for now, will integrate into Add cards
        >
        </button>

        {/* Personal Profile Card */}
        {personalProfile ? (
          <button onClick={() => onSelectProfile('personal', 'personal')} className="text-left p-6 bg-indigo-50 rounded-lg hover:shadow-md hover:bg-indigo-100 transition-all border border-indigo-200">
            <UserCircleIcon className="w-12 h-12 text-indigo-500 mb-3" />
            <h3 className="font-bold text-lg text-gray-900">{personalProfile.userName}</h3>
            <p className="text-gray-600">Personal Credit Health</p>
            <p className="mt-4 text-sm font-semibold text-indigo-700">View Dashboard &rarr;</p>
          </button>
        ) : (
          <button onClick={onAddPersonal} className="text-left p-6 bg-gray-100 rounded-lg hover:shadow-md hover:bg-gray-200 transition-all border border-gray-300 flex flex-col items-center justify-center">
            <PlusCircleIcon className="w-12 h-12 text-gray-500 mb-3" />
            <h3 className="font-bold text-lg text-gray-800">Add Personal Profile</h3>
            <p className="text-gray-600 text-center">Manage your individual credit score.</p>
          </button>
        )}

        {/* Business Profile Cards */}
        {businessProfiles.map(biz => (
          <button key={biz.businessId} onClick={() => onSelectProfile('business', biz.businessId)} className="text-left p-6 bg-green-50 rounded-lg hover:shadow-md hover:bg-green-100 transition-all border border-green-200">
            <BuildingOfficeIcon className="w-12 h-12 text-green-500 mb-3" />
            <h3 className="font-bold text-lg text-gray-900">{biz.businessName}</h3>
            <p className="text-gray-600">Business Credit Health</p>
            <p className="mt-4 text-sm font-semibold text-green-700">View Dashboard &rarr;</p>
          </button>
        ))}

        {/* Add Business Profile Card */}
        <button onClick={onAddBusiness} className="text-left p-6 bg-gray-100 rounded-lg hover:shadow-md hover:bg-gray-200 transition-all border border-gray-300 flex flex-col items-center justify-center">
          <PlusCircleIcon className="w-12 h-12 text-gray-500 mb-3" />
          <h3 className="font-bold text-lg text-gray-800">Add Business Profile</h3>
          <p className="text-gray-600 text-center">Track your MSME's credit.</p>
        </button>
      </div>
    </div>
  );
};

export default ProfileSelection;
