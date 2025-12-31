import { GoogleGenAI, Type } from "@google/genai";
import { CreditProfile, BusinessCreditProfile, ChatMessage, DashboardEnhancementsData } from "../types";

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY || API_KEY === 'placeholder_key_replace_me') {
  console.warn("Gemini API key not found or is placeholder. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY || 'dummy-key' });

function formatProfileForPrompt(profile: CreditProfile): string {
    const totalCardLimit = profile.cards.reduce((sum, card) => sum + card.limit, 0);
    const totalCardBalance = profile.cards.reduce((sum, card) => sum + card.balance, 0);
    const overallUtilization = totalCardLimit > 0 ? Math.round((totalCardBalance / totalCardLimit) * 100) : 0;

    let prompt = `
- Credit Score: ${profile.score}
- Payment History: ${profile.paymentHistory.onTime} on-time payments, ${profile.paymentHistory.late} late payments.
- Age of Oldest Account: ${profile.ageOfOldestAccount} years.
- Recent Hard Inquiries: ${profile.recentInquiries}.
- Overall Credit Card Utilization: ${overallUtilization}%.
`;
    if (profile.cards.length > 0) {
        prompt += "\nCredit Cards:\n";
        profile.cards.forEach(card => {
            const utilization = card.limit > 0 ? Math.round((card.balance / card.limit) * 100) : 0;
            prompt += `- ${card.name}: Limit ₹${card.limit}, Balance ₹${card.balance} (Utilization: ${utilization}%)\n`;
        });
    }
    if (profile.loans.length > 0) {
        prompt += "\nLoans:\n";
        profile.loans.forEach(loan => {
            prompt += `- ${loan.type} Loan: Total ₹${loan.totalAmount}, Outstanding ₹${loan.outstandingBalance}, EMI ₹${loan.monthlyPayment}\n`;
        });
    }
    return prompt;
}

function formatMsmeProfileForPrompt(profile: BusinessCreditProfile): string {
    const totalOdLimit = profile.overdraftAccounts.reduce((sum, acc) => sum + acc.limit, 0);
    const totalOdBalance = profile.overdraftAccounts.reduce((sum, acc) => sum + acc.balance, 0);
    const overallOdUtilization = totalOdLimit > 0 ? Math.round((totalOdBalance / totalOdLimit) * 100) : 0;

    let prompt = `
- CIBIL Rank: ${profile.cibilRank} (out of 10)
- CIBIL Commercial Score: ${profile.cibilScore}
- Payment History: ${profile.paymentHistory.onTimeTrades} on-time trade lines, ${profile.paymentHistory.lateTrades} late trade lines.
- Company Age: ${profile.companyAgeInYears} years.
- Recent Hard Inquiries: ${profile.recentInquiries}.
- Overall Overdraft Utilization: ${overallOdUtilization}%.
`;
    if (profile.overdraftAccounts.length > 0) {
        prompt += "\nOverdraft/Cash Credit Accounts:\n";
        profile.overdraftAccounts.forEach(acc => {
            const utilization = acc.limit > 0 ? Math.round((acc.balance / acc.limit) * 100) : 0;
            prompt += `- ${acc.bankName}: Limit ₹${acc.limit}, Balance ₹${acc.balance} (Utilization: ${utilization}%)\n`;
        });
    }
    if (profile.termLoans.length > 0) {
        prompt += "\nTerm Loans:\n";
        profile.termLoans.forEach(loan => {
            prompt += `- ${loan.bankName}: Total ₹${loan.totalAmount}, Outstanding ₹${loan.outstandingBalance}\n`;
        });
    }
    return prompt;
}

export const getChatResponse = async (
  profile: CreditProfile | BusinessCreditProfile,
  profileType: 'personal' | 'business',
  chatHistory: ChatMessage[],
  newMessage: string
): Promise<string> => {
  try {
    const model = 'gemini-3-flash-preview';
    const userPrompt = profileType === 'personal'
        ? formatProfileForPrompt(profile as CreditProfile)
        : formatMsmeProfileForPrompt(profile as BusinessCreditProfile);

    const historyText = chatHistory
      .map(msg => `${msg.sender === 'user' ? 'User' : 'AI'}: ${msg.text}`)
      .join('\n');

    const fullPrompt = `You are having a conversation with a user about their financial profile.

### User's Financial Profile (for context only, do not repeat it back to the user):
${userPrompt}

### Conversation History:
${historyText}

### New User Message:
User: ${newMessage}

### Your Task:
As the Financial Advisor, provide a helpful, concise, and conversational response to the user's latest message. Answer the question directly. Do not act like a document generator. Talk to them.

AI:`;

    const conversationalSystemInstruction = `You are a friendly, conversational AI financial advisor from Credit Health, designed for users in India. Your name is the Financial Advisor.
Your personality is helpful, empathetic, and professional, like a real human expert talking to a client.
- Keep your responses short and to the point (2-3 sentences max).
- Address the user's specific question directly.
- Avoid long, pre-written paragraphs. Break down information into easy-to-digest sentences.
- Ask clarifying questions if the user's query is unclear.
- Use a natural, human-like tone. Start with phrases like "Sure, I can help with that," or "That's a great question."
- Do NOT use markdown (###, *, etc.). Just write plain text.
- NEVER suggest risky financial products. Prioritize safety and ethical advice.`;

    const response = await ai.models.generateContent({
        model: model,
        contents: fullPrompt,
        config: {
            systemInstruction: conversationalSystemInstruction,
            temperature: 0.8,
        }
    });
    
    return response.text ?? 'I am not sure how to respond to that. Could you ask in a different way?';
  } catch (error) {
    console.error("Gemini API call failed for chat response:", error);
    throw new Error("Failed to get chat response from AI service.");
  }
};


export const generateProfileSnapshotSummary = async (profile: CreditProfile | BusinessCreditProfile, profileType: 'personal' | 'business'): Promise<string> => {
  try {
    const model = 'gemini-3-flash-preview';
    const userPrompt = profileType === 'personal' ? formatProfileForPrompt(profile as CreditProfile) : formatMsmeProfileForPrompt(profile as BusinessCreditProfile);
    
    const fullPrompt = `Based on the provided credit profile, write a very brief, friendly, two-sentence summary for the user.
    The first sentence should mention their strongest positive attribute.
    The second sentence should gently point out the primary area for improvement.
    
    Example for a good personal profile: "Your excellent payment history is the foundation of your strong credit score! Focusing on lowering your credit card utilization will help push your score even higher."
    Example for a fair business profile: "Your business has a stable history which lenders appreciate. Working on reducing overdraft utilization will significantly improve your CIBIL rank."

    ${userPrompt}`;
    
     const systemInstruction = `You are an expert, ethical, and friendly AI financial advisor for users in India. Your name is the Financial Advisor from Credit Health.
Your goal is to provide clear, actionable, and safe financial advice.
NEVER suggest taking on risky debt. Prioritize paying off high-interest debt and building an emergency fund. For MSMEs, prioritize statutory dues and maintaining healthy cash flow.
Provide explanations in a simple, easy-to-understand manner.
Use markdown for formatting, like '###' for headers and '*' for bullet points.
Be encouraging and positive in your tone. Do not make any guarantees about score increases. All advice is for educational purposes.
Your advice must be relevant to the Indian financial ecosystem (e.g., CIBIL scores, CIBIL Rank for MSMEs, common banks).`;
    
    const response = await ai.models.generateContent({
        model: model,
        contents: fullPrompt,
        config: {
            systemInstruction: systemInstruction,
            temperature: 0.8,
        }
    });
    
    return response.text ?? 'Could not generate summary.';
  } catch (error) {
    console.error("Gemini API call failed for snapshot summary:", error);
    throw new Error("Failed to get snapshot summary from AI service.");
  }
};

export const generateDashboardEnhancements = async (
    profile: CreditProfile | BusinessCreditProfile,
    profileType: 'personal' | 'business'
): Promise<DashboardEnhancementsData> => {
    try {
        const model = 'gemini-3-flash-preview';
        const userPrompt = profileType === 'personal'
            ? formatProfileForPrompt(profile as CreditProfile)
            : formatMsmeProfileForPrompt(profile as BusinessCreditProfile);
        
        const fullPrompt = `Analyze the following Indian ${profileType} credit profile and generate a JSON object with insights.

        Profile Data:
        ${userPrompt}
        
        Based on this data, provide:
        1.  alerts: 2-3 key alerts (positive, warning, or informational).
        2.  actionPlan: 3-4 specific, actionable steps for improvement.
        3.  prediction: A brief, encouraging sentence about potential improvement if the plan is followed.
        4.  educationTopics: 2-3 relevant educational topics based on the user's profile weaknesses.`;

        const response = await ai.models.generateContent({
            model: model,
            contents: fullPrompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        alerts: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    severity: { type: Type.STRING, enum: ['warning', 'info', 'success'] },
                                    message: { type: Type.STRING },
                                },
                            },
                        },
                        actionPlan: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    title: { type: Type.STRING },
                                    description: { type: Type.STRING },
                                },
                            },
                        },
                        prediction: { type: Type.STRING },
                        educationTopics: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    title: { type: Type.STRING },
                                    summary: { type: Type.STRING },
                                },
                            },
                        },
                    },
                },
            },
        });
        
        const jsonStr = response.text.trim();
        const parsedData: DashboardEnhancementsData = JSON.parse(jsonStr);
        return parsedData;

    } catch (error) {
        console.error("Gemini API call failed for dashboard enhancements:", error);
        // Return a default error state
        return {
            alerts: [{ severity: 'warning', message: 'Could not load AI insights. Please try again later.' }],
            actionPlan: [],
            prediction: 'AI analysis is currently unavailable.',
            educationTopics: [],
        };
    }
};