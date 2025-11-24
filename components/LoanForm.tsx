import React, { useState } from 'react';
import { LoanApplication, Gender, MaritalStatus, Education, PropertyArea } from '../types';
import { Info, DollarSign, Calendar, Users, Briefcase } from 'lucide-react';

interface LoanFormProps {
  onSubmit: (data: LoanApplication) => void;
  isLoading: boolean;
}

const initialData: LoanApplication = {
  gender: Gender.Male,
  married: MaritalStatus.Single,
  dependents: '0',
  education: Education.Graduate,
  selfEmployed: false,
  applicantIncome: 5000,
  coApplicantIncome: 0,
  loanAmount: 150000,
  loanAmountTerm: 360,
  creditHistory: true,
  propertyArea: PropertyArea.Urban,
};

export const LoanForm: React.FC<LoanFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<LoanApplication>(initialData);

  const handleChange = (field: keyof LoanApplication, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-100 bg-slate-50/50">
        <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-blue-600" />
          Applicant Details
        </h2>
        <p className="text-sm text-slate-500 mt-1">Please provide accurate financial information for the AI analysis.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Personal Details Section */}
        <div className="md:col-span-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Personal Information</h3>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Gender</label>
          <select 
            className="w-full rounded-lg border-slate-300 bg-slate-50 text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all p-2.5 border"
            value={formData.gender}
            onChange={(e) => handleChange('gender', e.target.value)}
          >
            {Object.values(Gender).map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Marital Status</label>
          <div className="flex gap-4">
            {Object.values(MaritalStatus).map(status => (
              <label key={status} className={`flex-1 flex items-center justify-center p-2.5 rounded-lg border cursor-pointer transition-all ${formData.married === status ? 'bg-blue-50 border-blue-500 text-blue-700' : 'bg-white border-slate-300 hover:bg-slate-50'}`}>
                <input 
                  type="radio" 
                  name="married" 
                  value={status} 
                  checked={formData.married === status}
                  onChange={() => handleChange('married', status)}
                  className="sr-only"
                />
                <span className="text-sm font-medium">{status}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Dependents</label>
          <select 
            className="w-full rounded-lg border-slate-300 bg-slate-50 text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all p-2.5 border"
            value={formData.dependents}
            onChange={(e) => handleChange('dependents', e.target.value)}
          >
            <option value="0">0</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3+">3+</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Education</label>
          <select 
            className="w-full rounded-lg border-slate-300 bg-slate-50 text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all p-2.5 border"
            value={formData.education}
            onChange={(e) => handleChange('education', e.target.value)}
          >
            {Object.values(Education).map(e => <option key={e} value={e}>{e}</option>)}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Employment Status</label>
          <div className="flex items-center gap-3">
            <label className="inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={formData.selfEmployed}
                onChange={(e) => handleChange('selfEmployed', e.target.checked)}
                className="sr-only peer"
              />
              <div className="relative w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              <span className="ms-3 text-sm font-medium text-gray-700">Self Employed?</span>
            </label>
          </div>
        </div>

        {/* Financial Details Section */}
        <div className="md:col-span-2 mt-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Financial Details</h3>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 flex items-center gap-1">
            Applicant Income <span className="text-xs text-slate-400">(Monthly)</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <DollarSign className="h-4 w-4 text-slate-400" />
            </div>
            <input 
              type="number" 
              className="w-full pl-10 rounded-lg border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all p-2.5 border"
              value={formData.applicantIncome}
              onChange={(e) => handleChange('applicantIncome', Number(e.target.value))}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 flex items-center gap-1">
            Co-Applicant Income <span className="text-xs text-slate-400">(Monthly)</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <DollarSign className="h-4 w-4 text-slate-400" />
            </div>
            <input 
              type="number" 
              className="w-full pl-10 rounded-lg border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all p-2.5 border"
              value={formData.coApplicantIncome}
              onChange={(e) => handleChange('coApplicantIncome', Number(e.target.value))}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Loan Amount</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <DollarSign className="h-4 w-4 text-slate-400" />
            </div>
            <input 
              type="number" 
              className="w-full pl-10 rounded-lg border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all p-2.5 border"
              value={formData.loanAmount}
              onChange={(e) => handleChange('loanAmount', Number(e.target.value))}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Loan Term (Months)</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Calendar className="h-4 w-4 text-slate-400" />
            </div>
            <select
              className="w-full pl-10 rounded-lg border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all p-2.5 border"
              value={formData.loanAmountTerm}
              onChange={(e) => handleChange('loanAmountTerm', Number(e.target.value))}
            >
                <option value={12}>12 Months (1 Year)</option>
                <option value={36}>36 Months (3 Years)</option>
                <option value={60}>60 Months (5 Years)</option>
                <option value={120}>120 Months (10 Years)</option>
                <option value={180}>180 Months (15 Years)</option>
                <option value={240}>240 Months (20 Years)</option>
                <option value={360}>360 Months (30 Years)</option>
                <option value={480}>480 Months (40 Years)</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Credit History</label>
          <div className="flex gap-4">
             <label className={`flex-1 flex items-center justify-center p-2.5 rounded-lg border cursor-pointer transition-all ${formData.creditHistory ? 'bg-green-50 border-green-500 text-green-700' : 'bg-white border-slate-300'}`}>
                <input 
                  type="radio" 
                  name="credit" 
                  checked={formData.creditHistory === true}
                  onChange={() => handleChange('creditHistory', true)}
                  className="sr-only"
                />
                <span className="text-sm font-medium">Good (1.0)</span>
              </label>
              <label className={`flex-1 flex items-center justify-center p-2.5 rounded-lg border cursor-pointer transition-all ${!formData.creditHistory ? 'bg-red-50 border-red-500 text-red-700' : 'bg-white border-slate-300'}`}>
                <input 
                  type="radio" 
                  name="credit" 
                  checked={formData.creditHistory === false}
                  onChange={() => handleChange('creditHistory', false)}
                  className="sr-only"
                />
                <span className="text-sm font-medium">Bad (0.0)</span>
              </label>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Property Area</label>
          <select 
            className="w-full rounded-lg border-slate-300 bg-slate-50 text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all p-2.5 border"
            value={formData.propertyArea}
            onChange={(e) => handleChange('propertyArea', e.target.value)}
          >
            {Object.values(PropertyArea).map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>

        <div className="md:col-span-2 pt-4">
          <button 
            type="submit" 
            disabled={isLoading}
            className={`w-full py-3.5 px-6 text-white font-semibold rounded-xl shadow-lg transition-all transform active:scale-95 ${isLoading ? 'bg-slate-400 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 shadow-blue-200'}`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing Profile...
              </span>
            ) : "Check Eligibility"}
          </button>
        </div>
      </form>
    </div>
  );
};
