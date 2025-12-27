import React, { useState, useEffect } from 'react';
import { CreditProfile, BusinessCreditProfile, DashboardEnhancementsData } from '../types';
import { generateDashboardEnhancements } from '../services/geminiService';
import { AlertTriangleIcon, InformationCircleIcon, CheckCircleIcon, RocketLaunchIcon, LightBulbIcon, CheckIcon, SparklesIcon } from './icons';

interface DashboardEnhancementsProps {
  profile: CreditProfile | BusinessCreditProfile;
  profileType: 'personal' | 'business';
}

const SkeletonLoader: React.FC = () => (
    <div className="bg-white p-6 rounded-2xl shadow-lg animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-1/3 mb-6"></div>
        <div className="h-10 bg-gray-200 rounded w-full mb-6"></div>
        <div className="space-y-4">
            <div className="h-20 bg-gray-200 rounded-lg"></div>
            <div className="h-20 bg-gray-200 rounded-lg"></div>
            <div className="h-20 bg-gray-200 rounded-lg"></div>
        </div>
    </div>
);

type TabName = 'action' | 'alerts' | 'education';

const DashboardEnhancements: React.FC<DashboardEnhancementsProps> = ({ profile, profileType }) => {
    const [data, setData] = useState<DashboardEnhancementsData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<TabName>('action');

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            const result = await generateDashboardEnhancements(profile, profileType);
            setData(result);
            setIsLoading(false);
        };
        fetchData();
    }, [profile, profileType]);

    if (isLoading) {
        return <SkeletonLoader />;
    }

    if (!data) {
        return null; // Or an error message component
    }

    const { alerts, actionPlan, prediction, educationTopics } = data;

    const alertConfig = {
        warning: { icon: <AlertTriangleIcon className="w-6 h-6 text-red-500" />, bgColor: 'bg-red-50', borderColor: 'border-red-200', textColor: 'text-red-800' },
        info: { icon: <InformationCircleIcon className="w-6 h-6 text-blue-500" />, bgColor: 'bg-blue-50', borderColor: 'border-blue-200', textColor: 'text-blue-800' },
        success: { icon: <CheckCircleIcon className="w-6 h-6 text-green-500" />, bgColor: 'bg-green-50', borderColor: 'border-green-200', textColor: 'text-green-800' },
    };
    
    const getTabClassName = (tabName: TabName) => {
        return activeTab === tabName 
            ? 'border-indigo-500 text-indigo-600' 
            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300';
    };
    
    const renderTabContent = () => {
        switch(activeTab) {
            case 'action':
                return (
                    <div>
                        <div className="bg-indigo-50 border border-indigo-200 text-indigo-900 p-4 rounded-lg mb-6">
                            <h3 className="font-bold text-md mb-2 flex items-center">
                                <RocketLaunchIcon className="w-5 h-5 mr-2"/>
                                Future Prediction
                            </h3>
                            <p className="text-sm">{prediction}</p>
                        </div>
                        <div className="space-y-4">
                            {actionPlan.length > 0 ? actionPlan.map((item, index) => (
                                <div key={index} className="flex items-start space-x-3">
                                    <div className="flex-shrink-0 bg-indigo-100 rounded-full p-1.5 mt-1">
                                        <CheckIcon className="w-4 h-4 text-indigo-600"/>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">{item.title}</p>
                                        <p className="text-sm text-gray-600">{item.description}</p>
                                    </div>
                                </div>
                            )) : <p className="text-sm text-gray-500">No specific actions recommended at this time. Keep up the good work!</p>}
                        </div>
                    </div>
                );
            case 'alerts':
                return (
                    <div className="space-y-3">
                        {alerts.map((alert, index) => {
                            const config = alertConfig[alert.severity];
                            return (
                                <div key={index} className={`flex items-start space-x-3 p-3 rounded-lg border ${config.bgColor} ${config.borderColor}`}>
                                    <div className="flex-shrink-0">{config.icon}</div>
                                    <p className={`text-sm font-medium ${config.textColor}`}>{alert.message}</p>
                                </div>
                            );
                        })}
                    </div>
                );
            case 'education':
                 return (
                    <div className="space-y-4">
                        {educationTopics.map((topic, index) => (
                            <div key={index} className="bg-gray-50 p-4 rounded-lg border">
                                <p className="font-semibold text-gray-800">{topic.title}</p>
                                <p className="text-sm text-gray-600 mt-1">{topic.summary}</p>
                            </div>
                        ))}
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                <SparklesIcon className="w-7 h-7 mr-2 text-indigo-500"/>
                AI-Powered Insights
            </h2>

            <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                    <button 
                        onClick={() => setActiveTab('action')} 
                        className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${getTabClassName('action')}`}
                    >
                        Action Plan
                    </button>
                    <button 
                        onClick={() => setActiveTab('alerts')} 
                        className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${getTabClassName('alerts')}`}
                    >
                        Alerts
                    </button>
                     <button 
                        onClick={() => setActiveTab('education')} 
                        className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${getTabClassName('education')}`}
                    >
                        Education Hub
                    </button>
                </nav>
            </div>

            <div className="mt-6">
                {renderTabContent()}
            </div>
        </div>
    );
};

export default DashboardEnhancements;
