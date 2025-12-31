
import { CreditProfile, BusinessProfile, BusinessCreditProfile, LenderInfo } from './types';

export const initialCreditProfile: CreditProfile = {
  userName: 'Alex Doe',
  score: 750,
  paymentHistory: { onTime: 48, late: 1 },
  ageOfOldestAccount: 5,
  recentInquiries: 2,
  cards: [
    { id: 'card-1', name: 'HDFC Millennia', limit: 100000, balance: 45000 },
    { id: 'card-2', name: 'ICICI Amazon Pay', limit: 50000, balance: 10000 },
  ],
  loans: [
    {
      id: 'loan-1',
      type: 'Personal',
      totalAmount: 500000,
      outstandingBalance: 250000,
      monthlyPayment: 10000,
    },
  ],
};

export const simulatedBureauProfiles: CreditProfile[] = [
  {
    userName: 'Rohan Sharma',
    score: 785,
    paymentHistory: { onTime: 120, late: 0 },
    ageOfOldestAccount: 8,
    recentInquiries: 1,
    cards: [
      { id: 'sim-card-1', name: 'SBI Elite Card', limit: 250000, balance: 15000 },
      { id: 'sim-card-2', name: 'Amex Gold', limit: 500000, balance: 0 }
    ],
    loans: [
      { id: 'sim-loan-1', type: 'Home', totalAmount: 4500000, outstandingBalance: 3200000, monthlyPayment: 35000 }
    ]
  },
  {
    userName: 'Priya Patel',
    score: 640,
    paymentHistory: { onTime: 24, late: 4 },
    ageOfOldestAccount: 3,
    recentInquiries: 5,
    cards: [
      { id: 'sim-card-3', name: 'Axis Ace', limit: 50000, balance: 48000 }
    ],
    loans: [
      { id: 'sim-loan-2', type: 'Personal', totalAmount: 200000, outstandingBalance: 180000, monthlyPayment: 8000 }
    ]
  }
];

export const simulatedBusinessBureauProfiles: { credit: BusinessCreditProfile, details: BusinessProfile }[] = [
  {
    details: {
      businessId: 'sim-biz-1',
      businessName: 'TechFlow Solutions',
      businessType: 'pvtLtd',
      pan: 'TECHF1234S',
      gstin: '27TECHF1234S1Z5'
    },
    credit: {
      businessId: 'sim-biz-1',
      cibilRank: 2,
      cibilScore: 820,
      paymentHistory: { onTimeTrades: 45, lateTrades: 0 },
      companyAgeInYears: 6,
      recentInquiries: 0,
      overdraftAccounts: [
        { id: 'sim-od-1', bankName: 'HDFC Bank', limit: 2500000, balance: 200000 }
      ],
      termLoans: []
    }
  }
];

// --- MSME ADDITIONS ---

export const initialBusinessProfile: BusinessProfile = {
  businessId: `biz-${Date.now()}`,
  businessName: '',
  businessType: 'pvtLtd',
  pan: '',
  gstin: '',
};

export const initialBusinessCreditProfile: BusinessCreditProfile = {
  businessId: initialBusinessProfile.businessId,
  cibilRank: 10,
  cibilScore: 300,
  paymentHistory: { onTimeTrades: 0, lateTrades: 0 },
  companyAgeInYears: 0,
  recentInquiries: 0,
  overdraftAccounts: [],
  termLoans: []
};


// --- Loan Discovery ADDITIONS ---

export const lenderDatabase: LenderInfo[] = [
  {
    name: 'State Bank of India (SBI)',
    logoUrl: 'https://logo.clearbit.com/sbi.co.in',
    loanCategory: 'Personal',
    eligibleUser: 'Individual',
    description: 'India\'s largest public sector bank, offering a wide range of personal loans for salaried and self-employed individuals.',
    websiteUrl: 'https://sbi.co.in/web/personal-banking/loans/personal-loans',
    minScore: 700,
  },
  {
    name: 'HDFC Bank',
    logoUrl: 'https://logo.clearbit.com/hdfcbank.com',
    loanCategory: 'WorkingCapital',
    eligibleUser: 'MSME',
    description: 'Leading private bank providing flexible Working Capital loans to manage your business\'s day-to-day operational expenses.',
    websiteUrl: 'https://www.hdfcbank.com/sme/sme-loans',
    minRank: 6,
  },
  {
    name: 'Bajaj Finserv',
    logoUrl: 'https://logo.clearbit.com/bajajfinserv.in',
    loanCategory: 'Personal',
    eligibleUser: 'Individual',
    description: 'A popular NBFC known for quick approvals on personal loans with flexible repayment options.',
    websiteUrl: 'https://www.bajajfinserv.in/personal-loan',
    minScore: 720,
  },
  {
    name: 'Mudra Loan Scheme (PMMY)',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/MUDRA_Bank_Logo.svg/1200px-MUDRA_Bank_Logo.svg.png',
    loanCategory: 'GovtScheme',
    eligibleUser: 'MSME',
    description: 'A government initiative to provide funding to non-corporate, non-farm small/micro enterprises. Loans up to ₹10 lakh.',
    websiteUrl: 'https://www.mudra.org.in/',
  },
  {
    name: 'ICICI Bank',
    logoUrl: 'https://logo.clearbit.com/icicibank.com',
    loanCategory: 'TermLoan',
    eligibleUser: 'MSME',
    description: 'Offers structured Term Loans for business expansion, asset purchase, or long-term investments in your MSME.',
    websiteUrl: 'https://www.icicibank.com/business-banking/loans/business-loan',
    minRank: 5,
  },
  {
    name: 'Credit Guarantee Scheme (CGTMSE)',
    logoUrl: 'https://static.india.gov.in/s3fsi/2021/01/5ffc272719a20-e1610360615962.png',
    loanCategory: 'GovtScheme',
    eligibleUser: 'MSME',
    description: 'A government scheme providing collateral-free credit to micro and small enterprises. It guarantees a portion of the loan to the lender.',
    websiteUrl: 'https://www.cgtmse.in/',
  },
];

export const sampleImprovementActions: CreditProfile['userName'] extends string ? any[] : any[] = [
  {
    id: '1',
    title: 'Reduce Credit Utilization',
    description: 'Your current utilization is 45%. Reducing it below 30% can boost your score by up to 40 points.',
    impact: 'High',
    category: 'Utilization'
  },
  {
    id: '2',
    title: 'Fix Payment History',
    description: 'You have 1 late payment from 6 months ago. Consistent on-time payments for the next 6 months will minimize its impact.',
    impact: 'High',
    category: 'Payment History'
  },
  {
    id: '3',
    title: 'Increase Credit Age',
    description: 'Avoid closing your oldest credit card (HDFC Millennia) as it contributes to your 5-year credit history.',
    impact: 'Medium',
    category: 'Credit Age'
  }
];