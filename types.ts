export enum Gender {
  Male = 'Male',
  Female = 'Female',
  Other = 'Other',
}

export enum MaritalStatus {
  Married = 'Married',
  Single = 'Single',
}

export enum Education {
  Graduate = 'Graduate',
  NotGraduate = 'Not Graduate',
}

export enum PropertyArea {
  Urban = 'Urban',
  Semiurban = 'Semiurban',
  Rural = 'Rural',
}

export interface LoanApplication {
  gender: Gender;
  married: MaritalStatus;
  dependents: string;
  education: Education;
  selfEmployed: boolean;
  applicantIncome: number;
  coApplicantIncome: number;
  loanAmount: number;
  loanAmountTerm: number; // in months
  creditHistory: boolean; // true = 1.0, false = 0.0
  propertyArea: PropertyArea;
}

export interface PredictionResponse {
  isEligible: boolean;
  confidenceScore: number; // 0-100
  riskLevel: 'Low' | 'Medium' | 'High';
  maxLoanAmount: number; // Suggested max amount
  reasoning: string[];
  recommendations: string[];
}

export type ApplicationStatus = 'idle' | 'analyzing' | 'complete' | 'error';
