import React from 'react';
import { CreditProfile, BusinessCreditProfile } from '../types';
import { SparklesIcon } from './icons';
import Chatbot from './Chatbot';

interface AiCoachProps {
  profile: CreditProfile | BusinessCreditProfile;
  profileType: 'personal' | 'business';
}

const AiCoach: React.FC<AiCoachProps> = ({ profile, profileType }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg h-full flex flex-col">
      <Chatbot
        profile={profile}
        profileType={profileType}
        title="Financial Advisor"
        titleIcon={
          <div className="flex-shrink-0 bg-indigo-100 rounded-full p-2 mr-3">
            <SparklesIcon className="w-6 h-6 text-indigo-600" />
          </div>
        }
        initialMessage="Hello! I'm your AI Financial Advisor. How can I help you understand or improve your credit today? You can ask me anything about your profile."
      />
    </div>
  );
};

export default AiCoach;