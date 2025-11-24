import { GoogleGenAI, Type, Schema } from "@google/genai";
import { LoanApplication, PredictionResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    isEligible: {
      type: Type.BOOLEAN,
      description: "Whether the applicant is eligible for the loan.",
    },
    confidenceScore: {
      type: Type.NUMBER,
      description: "A score from 0 to 100 indicating the strength of the application.",
    },
    riskLevel: {
      type: Type.STRING,
      enum: ["Low", "Medium", "High"],
      description: "The calculated risk level of lending to this applicant.",
    },
    maxLoanAmount: {
      type: Type.NUMBER,
      description: "The estimated maximum loan amount the applicant could responsibly service.",
    },
    reasoning: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of reasons for the decision.",
    },
    recommendations: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: " actionable advice to improve eligibility or financial health.",
    },
  },
  required: ["isEligible", "confidenceScore", "riskLevel", "maxLoanAmount", "reasoning", "recommendations"],
};

export const analyzeLoanEligibility = async (data: LoanApplication): Promise<PredictionResponse> => {
  const prompt = `
    Act as a senior bank loan officer and financial risk analyst.
    Evaluate the following loan application data for eligibility.
    
    Applicant Data:
    - Gender: ${data.gender}
    - Marital Status: ${data.married}
    - Dependents: ${data.dependents}
    - Education: ${data.education}
    - Self Employed: ${data.selfEmployed ? "Yes" : "No"}
    - Applicant Monthly Income: $${data.applicantIncome}
    - Co-Applicant Monthly Income: $${data.coApplicantIncome}
    - Requested Loan Amount: $${data.loanAmount}
    - Loan Term: ${data.loanAmountTerm} months
    - Credit History meets guidelines: ${data.creditHistory ? "Yes" : "No"}
    - Property Area: ${data.propertyArea}

    Consider standard debt-to-income ratios (DTI), the impact of credit history (critical factor), stability of income, and loan term.
    Provide a realistic prediction. 
    If Credit History is 'No', the eligibility should almost certainly be false unless there are exceptional compensating factors.
    The 'maxLoanAmount' should be a safe estimate based on their income and term.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.2, // Low temperature for consistent, analytical results
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as PredictionResponse;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};
