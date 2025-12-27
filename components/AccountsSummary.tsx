
import React from 'react';
import { CreditProfile } from '../types';
import { CreditCardIcon, BanknotesIcon } from './icons';

const AccountsSummary: React.FC<{ profile: CreditProfile }> = ({ profile }) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-700 mb-3 flex items-center">
          <CreditCardIcon className="w-6 h-6 mr-2 text-indigo-600" />
          Credit Cards
        </h3>
        <div className="space-y-4">
          {profile.cards.map((card) => {
            const utilization = card.limit > 0 ? Math.round((card.balance / card.limit) * 100) : 0;
            return (
              <div key={card.id} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <p className="font-semibold">{card.name}</p>
                  <p className="text-sm font-medium text-gray-600">
                    Util: <span className={utilization > 30 ? 'text-red-500' : 'text-green-500'}>{utilization}%</span>
                  </p>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    className={`${utilization > 30 ? 'bg-red-500' : 'bg-green-500'} h-2.5 rounded-full`}
                    style={{ width: `${utilization > 100 ? 100 : utilization}%` }}
                  ></div>
                </div>
                <div className="flex justify-between items-center mt-3 text-sm">
                    <div>
                        <p className="text-gray-500 text-xs mb-0.5">Balance</p>
                        <p className="font-semibold text-gray-800 text-base">₹{card.balance.toLocaleString('en-IN')}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-gray-500 text-xs mb-0.5">Limit</p>
                        <p className="font-semibold text-gray-800 text-base">₹{card.limit.toLocaleString('en-IN')}</p>
                    </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-700 mb-3 flex items-center">
          <BanknotesIcon className="w-6 h-6 mr-2 text-indigo-600" />
          Loans
        </h3>
        <div className="space-y-4">
          {profile.loans.map((loan) => (
            <div key={loan.id} className="p-4 bg-gray-50 rounded-lg">
               <div className="flex justify-between items-center mb-3">
                <p className="font-semibold">{loan.type} Loan</p>
               </div>
               <div className="grid grid-cols-3 gap-2 text-sm">
                <div className="text-left">
                    <p className="text-gray-500 text-xs mb-0.5">Outstanding</p>
                    <p className="font-semibold text-gray-800 text-base">₹{loan.outstandingBalance.toLocaleString('en-IN')}</p>
                </div>
                <div className="text-center">
                    <p className="text-gray-500 text-xs mb-0.5">Total Amount</p>
                    <p className="font-semibold text-gray-800 text-base">₹{loan.totalAmount.toLocaleString('en-IN')}</p>
                </div>
                <div className="text-right">
                    <p className="text-gray-500 text-xs mb-0.5">Monthly EMI</p>
                    <p className="font-semibold text-gray-800 text-base">₹{loan.monthlyPayment.toLocaleString('en-IN')}</p>
                </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AccountsSummary;
