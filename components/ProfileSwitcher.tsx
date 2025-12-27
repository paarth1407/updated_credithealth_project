import React, { useState, useRef, useEffect } from 'react';
import { CreditProfile, BusinessProfile, BusinessCreditProfile } from '../types';
import { UserCircleIcon, BuildingOfficeIcon, PlusCircleIcon, CheckIcon } from './icons';

interface ProfileSwitcherProps {
  personalProfile: CreditProfile | null;
  businessProfiles: BusinessProfile[];
  activeView: 'personal' | 'business' | 'selection';
  activeBusinessId: string | null;
  onSelectProfile: (type: 'personal' | 'business', id: string) => void;
  onAddPersonal: () => void;
  onAddBusiness: () => void;
  onGoToSelection: () => void;
}

const ProfileSwitcher: React.FC<ProfileSwitcherProps> = ({
  personalProfile,
  businessProfiles,
  activeView,
  activeBusinessId,
  onSelectProfile,
  onAddPersonal,
  onAddBusiness,
  onGoToSelection
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const switcherRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (switcherRef.current && !switcherRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  const getActiveProfileName = () => {
    if (activeView === 'personal' && personalProfile) {
        return personalProfile.userName;
    }
    if (activeView === 'business' && activeBusinessId) {
        const biz = businessProfiles.find(b => b.businessId === activeBusinessId);
        return biz?.businessName || 'Business';
    }
    return 'Select Profile';
  };

  const getActiveProfileIcon = () => {
    if (activeView === 'personal') {
        return <UserCircleIcon className="w-5 h-5 text-indigo-700" />;
    }
    if (activeView === 'business') {
        return <BuildingOfficeIcon className="w-5 h-5 text-green-700" />;
    }
    return <UserCircleIcon className="w-5 h-5 text-gray-500" />;
  };

  return (
    <div className="relative" ref={switcherRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      >
        {getActiveProfileIcon()}
        <span className="font-semibold text-gray-700">{getActiveProfileName()}</span>
        <svg className={`w-5 h-5 text-gray-500 transition-transform ${isOpen ? 'transform rotate-180' : ''}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-xl z-20 border border-gray-200">
          <div className="p-2">
            <div className="px-2 py-1 text-xs font-semibold text-gray-500 uppercase">Switch Profile</div>
            
            {/* Personal Profile */}
            {personalProfile && (
              <button
                onClick={() => {
                    onSelectProfile('personal', 'personal');
                    setIsOpen(false);
                }}
                className="w-full text-left flex items-center p-2 rounded-md hover:bg-gray-100"
              >
                <UserCircleIcon className="w-6 h-6 mr-3 text-indigo-500" />
                <div className="flex-grow">
                  <p className="font-semibold text-gray-800">{personalProfile.userName}</p>
                  <p className="text-sm text-gray-500">Personal</p>
                </div>
                {activeView === 'personal' && <CheckIcon className="w-5 h-5 text-indigo-600" />}
              </button>
            )}

            {/* Business Profiles */}
            {businessProfiles.map(biz => (
              <button
                key={biz.businessId}
                onClick={() => {
                    onSelectProfile('business', biz.businessId);
                    setIsOpen(false);
                }}
                className="w-full text-left flex items-center p-2 rounded-md hover:bg-gray-100"
              >
                <BuildingOfficeIcon className="w-6 h-6 mr-3 text-green-500" />
                <div className="flex-grow">
                  <p className="font-semibold text-gray-800">{biz.businessName}</p>
                  <p className="text-sm text-gray-500">Business</p>
                </div>
                {activeView === 'business' && activeBusinessId === biz.businessId && (
                    <CheckIcon className="w-5 h-5 text-green-600" />
                )}
              </button>
            ))}
          </div>

          <div className="border-t border-gray-100 p-2">
            <button
              onClick={() => {
                onAddPersonal();
                setIsOpen(false);
              }}
              className="w-full text-left flex items-center p-2 rounded-md hover:bg-gray-100 text-gray-700"
            >
              <UserCircleIcon className="w-6 h-6 mr-3 text-gray-400" />
              <span>{personalProfile ? 'Edit Personal Profile' : 'Add Personal Profile'}</span>
            </button>
            <button
              onClick={() => {
                onAddBusiness();
                setIsOpen(false);
              }}
              className="w-full text-left flex items-center p-2 rounded-md hover:bg-gray-100 text-gray-700"
            >
              <PlusCircleIcon className="w-6 h-6 mr-3 text-gray-400" />
              <span>Add Business Profile</span>
            </button>
             <button
              onClick={() => {
                onGoToSelection();
                setIsOpen(false);
              }}
              className="w-full text-left flex items-center p-2 rounded-md hover:bg-gray-100 text-gray-700"
            >
              <svg className="w-6 h-6 mr-3 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 8.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 018.25 20.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6A2.25 2.25 0 0115.75 3.75h2.25A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25A2.25 2.25 0 0113.5 8.25V6zM13.5 15.75A2.25 2.25 0 0115.75 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25h-2.25a2.25 2.25 0 01-2.25-2.25v-2.25z" />
              </svg>
              <span>View All Profiles</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileSwitcher;