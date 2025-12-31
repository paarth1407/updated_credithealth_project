import React from 'react';
import { ImprovementAction } from '../types';

interface ImprovementPlanProps {
    actions: ImprovementAction[];
}

const ImprovementPlan: React.FC<ImprovementPlanProps> = ({ actions }) => {
    const getImpactColor = (impact: string) => {
        switch (impact) {
            case 'High': return 'bg-red-100 text-red-800 border-red-200';
            case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'Low': return 'bg-blue-100 text-blue-800 border-blue-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Personalized Improvement Plan
                </h2>
                <p className="text-indigo-100 mt-1">Follow these steps to reach a 750+ score</p>
            </div>
            <div className="p-6 space-y-4">
                {actions.map((action) => (
                    <div key={action.id} className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all group">
                        <div className={`mt-1 px-2.5 py-0.5 rounded-full text-xs font-bold border ${getImpactColor(action.impact)}`}>
                            {action.impact} Impact
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-gray-900 group-hover:text-indigo-700 transition-colors">{action.title}</h3>
                            <p className="text-sm text-gray-600 mt-1 leading-relaxed">{action.description}</p>
                            <div className="mt-2 flex items-center gap-2">
                                <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400">{action.category}</span>
                            </div>
                        </div>
                        <button className="self-center p-2 rounded-full bg-gray-50 text-gray-400 hover:bg-indigo-600 hover:text-white transition-all">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                            </svg>
                        </button>
                    </div>
                ))}
            </div>
            <div className="bg-gray-50 p-4 text-center border-t border-gray-100">
                <button className="text-indigo-600 font-bold text-sm hover:text-indigo-800 transition-colors">
                    View Detailed Credit Analysis →
                </button>
            </div>
        </div>
    );
};

export default ImprovementPlan;
