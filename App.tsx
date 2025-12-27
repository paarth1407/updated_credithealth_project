import React, { useState, useCallback, useEffect } from 'react';
import { CreditProfile, BusinessProfile, BusinessCreditProfile } from './types';
import Dashboard from './components/Dashboard';
import CreditProfileForm from './components/CreditProfileForm';
import { initialCreditProfile } from './constants';
import AiCoach from './components/AiCoach';
import MsmeDashboard from './components/MsmeDashboard';
import LoanDiscovery from './components/LoanDiscovery';
import ProfileSelection from './components/ProfileSelection';
import BusinessProfileForm from './components/BusinessProfileForm';
import ProfileSwitcher from './components/ProfileSwitcher';

const App: React.FC = () => {
  const [view, setView] = useState<'selection' | 'personal' | 'business'>('selection');
  
  const [personalProfile, setPersonalProfile] = useState<CreditProfile | null>(null);
  const [businessProfiles, setBusinessProfiles] = useState<BusinessProfile[]>([]);
  const [businessCreditProfiles, setBusinessCreditProfiles] = useState<BusinessCreditProfile[]>([]);
  
  const [selectedBusinessId, setSelectedBusinessId] = useState<string | null>(null);
  
  const [isPersonalFormOpen, setIsPersonalFormOpen] = useState(false);
  const [isBusinessFormOpen, setIsBusinessFormOpen] = useState(false);
  const [isLoanDiscoveryOpen, setIsLoanDiscoveryOpen] = useState(false);
  
  const [showWelcomeBanner, setShowWelcomeBanner] = useState(false);

  const handleSavePersonalProfile = (profile: CreditProfile) => {
    const isInitialSetup = !personalProfile;
    setPersonalProfile(profile);
    setIsPersonalFormOpen(false);
    if (isInitialSetup) {
      setShowWelcomeBanner(true);
      setView('personal');
    }
  };

  const handleSaveBusinessProfile = (profile: BusinessCreditProfile, details: BusinessProfile) => {
    setBusinessProfiles(prev => [...prev.filter(p => p.businessId !== details.businessId), details]);
    setBusinessCreditProfiles(prev => [...prev.filter(p => p.businessId !== profile.businessId), profile]);
    setIsBusinessFormOpen(false);
    setSelectedBusinessId(details.businessId);
    setView('business');
  };
  
  const handleSelectProfile = (type: 'personal' | 'business', id: string) => {
    if (type === 'personal' && personalProfile) {
      setView('personal');
    } else if (type === 'business') {
      setSelectedBusinessId(id);
      setView('business');
    }
  };

  useEffect(() => {
    if (showWelcomeBanner && personalProfile && view === 'personal') {
      const speakWelcomeMessage = () => {
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(`Welcome, ${personalProfile.userName}!`);
          utterance.lang = 'en-IN';
          utterance.rate = 0.9;
          window.speechSynthesis.speak(utterance);
        } else {
          console.warn('Speech synthesis not supported in this browser.');
        }
      };
      speakWelcomeMessage();
    }
  }, [showWelcomeBanner, personalProfile, view]);

  useEffect(() => {
    if (view === 'business' && selectedBusinessId) {
        const currentBusiness = businessProfiles.find(p => p.businessId === selectedBusinessId);
        if (currentBusiness?.businessName) {
            const speakWelcomeMessage = () => {
                if ('speechSynthesis' in window) {
                    window.speechSynthesis.cancel();
                    const utterance = new SpeechSynthesisUtterance(`Welcome ${currentBusiness.businessName}.`);
                    utterance.lang = 'en-IN';
                    utterance.rate = 0.9;
                    window.speechSynthesis.speak(utterance);
                } else {
                    console.warn('Speech synthesis not supported in this browser.');
                }
            };
            speakWelcomeMessage();
        }
    }
  }, [view, selectedBusinessId, businessProfiles]);

  const currentBusiness = businessProfiles.find(p => p.businessId === selectedBusinessId);
  const currentBusinessCredit = businessCreditProfiles.find(p => p.businessId === selectedBusinessId);
  
  const getHeaderTitle = () => {
    if (view === 'personal' && personalProfile) return `${personalProfile.userName}'s Dashboard`;
    if (view === 'business' && currentBusiness) return `${currentBusiness.businessName}'s Dashboard`;
    return 'Your Credit Profiles';
  }

  const renderContent = () => {
    switch (view) {
      case 'personal':
        if (!personalProfile) return null;
        return (
          <>
            {showWelcomeBanner && (
              <div className="bg-indigo-600 text-white p-4 rounded-lg mb-6 shadow-lg flex justify-between items-center" role="alert">
                <h2 className="text-xl font-semibold">Welcome, {personalProfile.userName}!</h2>
                <button onClick={() => setShowWelcomeBanner(false)} className="p-1 rounded-full hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-white" aria-label="Dismiss welcome message">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            )}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <Dashboard profile={personalProfile} />
                <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
                  <h2 className="text-xl font-bold text-gray-800 mb-2">Ready for a Loan?</h2>
                  <p className="text-gray-600 mb-4">Discover loan options and get personalized guidance.</p>
                  <button onClick={() => setIsLoanDiscoveryOpen(true)} className="px-6 py-2 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition">
                    Loan Discovery & Guidance
                  </button>
                </div>
              </div>
              <div className="lg:col-span-1">
                <AiCoach profile={personalProfile} profileType="personal" />
              </div>
            </div>
          </>
        );
      case 'business':
        if (!currentBusinessCredit) return null;
        return (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <MsmeDashboard profile={currentBusinessCredit} />
                 <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
                    <h2 className="text-xl font-bold text-gray-800 mb-2">Ready for a Business Loan?</h2>
                    <p className="text-gray-600 mb-4">Discover loan options and get personalized guidance.</p>
                    <button onClick={() => setIsLoanDiscoveryOpen(true)} className="px-6 py-2 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition">
                        Loan Discovery & Guidance
                    </button>
                </div>
              </div>
              <div className="lg:col-span-1">
                 <AiCoach profile={currentBusinessCredit} profileType="business" />
              </div>
            </div>
        );
      case 'selection':
      default:
        return <ProfileSelection
          personalProfile={personalProfile}
          businessProfiles={businessProfiles}
          onSelectProfile={handleSelectProfile}
          onAddPersonal={() => setIsPersonalFormOpen(true)}
          onAddBusiness={() => setIsBusinessFormOpen(true)}
        />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">{getHeaderTitle()}</h1>
          {view !== 'selection' && (
            <ProfileSwitcher
              personalProfile={personalProfile}
              businessProfiles={businessProfiles}
              activeView={view}
              activeBusinessId={selectedBusinessId}
              onSelectProfile={handleSelectProfile}
              onAddPersonal={() => setIsPersonalFormOpen(true)}
              onAddBusiness={() => setIsBusinessFormOpen(true)}
              onGoToSelection={() => setView('selection')}
            />
          )}
        </div>
      </header>
      <main className="max-w-7xl mx-auto my-6 p-8 electric-container rounded-2xl">
        {renderContent()}
      </main>

      {isPersonalFormOpen && (
        <CreditProfileForm
          isOpen={isPersonalFormOpen}
          onClose={() => setIsPersonalFormOpen(false)}
          onSave={handleSavePersonalProfile}
          initialProfile={personalProfile || initialCreditProfile}
        />
      )}
      {isBusinessFormOpen && (
        <BusinessProfileForm
          isOpen={isBusinessFormOpen}
          onClose={() => setIsBusinessFormOpen(false)}
          onSave={handleSaveBusinessProfile}
        />
      )}
      {isLoanDiscoveryOpen && (
         <LoanDiscovery
            isOpen={isLoanDiscoveryOpen}
            onClose={() => setIsLoanDiscoveryOpen(false)}
            personalProfile={view === 'personal' ? personalProfile : null}
            businessProfile={view === 'business' ? currentBusinessCredit : undefined}
          />
      )}
    </div>
  );
};

export default App;
