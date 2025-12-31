import React, { useState } from 'react';

interface CreditSimulatorProps {
    currentScore: number;
}

const CreditSimulator: React.FC<CreditSimulatorProps> = ({ currentScore }) => {
    const [simulatedScore, setSimulatedScore] = useState(currentScore);
    const [activeScenarios, setActiveScenarios] = useState<string[]>([]);

    const scenarios = [
        { id: 'pay-debt', name: 'Pay off ₹50,000 Debt', impact: 25, icon: '💰' },
        { id: 'new-card', name: 'Open New Credit Card', impact: -15, icon: '💳' },
        { id: 'miss-payment', name: 'Miss a Payment', impact: -80, icon: '⚠️' },
        { id: 'limit-increase', name: 'Increase Credit Limit', impact: 15, icon: '📈' },
    ];

    const toggleScenario = (id: string, impact: number) => {
        if (activeScenarios.includes(id)) {
            setActiveScenarios(activeScenarios.filter(sid => sid !== id));
            setSimulatedScore(prev => prev - impact);
        } else {
            setActiveScenarios([...activeScenarios, id]);
            setSimulatedScore(prev => prev + impact);
        }
    };

    const getScoreColor = (score: number) => {
        if (score >= 750) return 'text-green-600';
        if (score >= 700) return 'text-lime-600';
        if (score >= 650) return 'text-yellow-600';
        return 'text-red-600';
    };

    return (
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    Credit Score Simulator
                </h2>
                <p className="text-emerald-100 mt-1">See how your actions affect your future score</p>
            </div>

            <div className="p-8 flex flex-col items-center justify-center border-b border-gray-50">
                <div className="relative">
                    <svg className="w-48 h-48">
                        <circle className="text-gray-100" strokeWidth="10" stroke="currentColor" fill="transparent" r="80" cx="96" cy="96" />
                        <circle
                            className={`${getScoreColor(simulatedScore)} transition-all duration-500 ease-out`}
                            strokeWidth="10"
                            strokeDasharray={502}
                            strokeDashoffset={502 - (502 * (simulatedScore - 300)) / 600}
                            strokeLinecap="round"
                            stroke="currentColor"
                            fill="transparent"
                            r="80"
                            cx="96"
                            cy="96"
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className={`text-5xl font-black ${getScoreColor(simulatedScore)}`}>{simulatedScore}</span>
                        <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">Simulated Score</span>
                    </div>
                </div>

                <div className="mt-4 flex gap-8">
                    <div className="text-center">
                        <p className="text-xs text-gray-400 font-bold uppercase">Current</p>
                        <p className="text-lg font-bold text-gray-700">{currentScore}</p>
                    </div>
                    <div className="text-center">
                        <p className="text-xs text-gray-400 font-bold uppercase">Change</p>
                        <p className={`text-lg font-bold ${simulatedScore >= currentScore ? 'text-green-600' : 'text-red-600'}`}>
                            {simulatedScore >= currentScore ? '+' : ''}{simulatedScore - currentScore}
                        </p>
                    </div>
                </div>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-3">
                {scenarios.map((s) => (
                    <button
                        key={s.id}
                        onClick={() => toggleScenario(s.id, s.impact)}
                        className={`flex items-center gap-3 p-4 rounded-xl border transition-all text-left ${activeScenarios.includes(s.id)
                                ? 'bg-emerald-50 border-emerald-500 ring-1 ring-emerald-500'
                                : 'bg-white border-gray-100 hover:border-emerald-200 hover:bg-emerald-50/30'
                            }`}
                    >
                        <span className="text-2xl">{s.icon}</span>
                        <div className="flex-1">
                            <p className="text-sm font-bold text-gray-900">{s.name}</p>
                            <p className={`text-xs font-bold ${s.impact > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {s.impact > 0 ? '+' : ''}{s.impact} Points
                            </p>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${activeScenarios.includes(s.id) ? 'bg-emerald-500 border-emerald-500' : 'border-gray-200'
                            }`}>
                            {activeScenarios.includes(s.id) && (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-white" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                            )}
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default CreditSimulator;
