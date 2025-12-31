export interface CreditCard {
  id: string;
  name: string;
  limit: number;
  balance: number;
}

export interface Loan {
  id: string;
  type: 'Personal' | 'Home' | 'Auto' | 'Other';
  totalAmount: number;
  outstandingBalance: number;
  monthlyPayment: number;
}

export interface CreditProfile {
  userName: string;
  score: number;
  paymentHistory: {
    onTime: number;
    late: number;
  };
  ageOfOldestAccount: number; // in years
  recentInquiries: number;
  cards: CreditCard[];
  loans: Loan[];
}

// MSME Specific Types
export interface BusinessProfile {
  businessId: string;
  businessName: string;
  businessType: 'soleProprietor' | 'partnership' | 'pvtLtd' | 'llp';
  pan: string;
  gstin?: string;
}

export interface OverdraftAccount {
  id: string;
  bankName: string;
  limit: number;
  balance: number;
}

export interface TermLoan {
  id: string;
  bankName: string;
  totalAmount: number;
  outstandingBalance: number;
}

export interface BusinessCreditProfile {
  businessId: string;
  cibilRank: number; // 1-10 scale
  cibilScore: number; // 300-900 commercial score
  paymentHistory: {
    onTimeTrades: number;
    lateTrades: number;
  };
  companyAgeInYears: number;
  recentInquiries: number;
  overdraftAccounts: OverdraftAccount[];
  termLoans: TermLoan[];
}

// --- Loan Discovery ADDITIONS ---
export type LoanCategory = 'Personal' | 'WorkingCapital' | 'TermLoan' | 'GovtScheme';
export type UserType = 'Individual' | 'MSME' | 'Any';

export interface LenderInfo {
  name: string;
  logoUrl: string; // URL to a logo asset
  loanCategory: LoanCategory;
  eligibleUser: UserType;
  description: string;
  websiteUrl: string;
  minScore?: number; // Optional filter criteria
  minRank?: number; // Optional filter criteria for MSME
}

// --- Chatbot ADDITIONS ---
export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
}

// --- Dashboard Enhancements ---
export interface Alert {
  severity: 'warning' | 'info' | 'success';
  message: string;
}

export interface ActionPlanItem {
  title: string;
  description: string;
}

export interface EducationTopic {
  title: string;
  summary: string;
}

export interface DashboardEnhancementsData {
  alerts: Alert[];
  actionPlan: ActionPlanItem[];
  prediction: string;
  educationTopics: EducationTopic[];
}

// --- Goodscore Enhancements ---
export interface ImprovementAction {
  id: string;
  title: string;
  description: string;
  impact: 'High' | 'Medium' | 'Low';
  category: 'Payment History' | 'Utilization' | 'Credit Age' | 'Inquiries' | 'Credit Mix';
}

export interface SimulationScenario {
  id: string;
  name: string;
  description: string;
  impact: number; // Positive or negative score change
}