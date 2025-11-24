import React, { useState } from 'react';
import { Header } from './components/Header';
import { LoanForm } from './components/LoanForm';
import { ResultsView } from './components/ResultsView';
import { LoanApplication, ApplicationStatus, PredictionResponse } from './types';
import { analyzeLoanEligibility } from './services/geminiService';
import { RotateCcw } from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<ApplicationStatus>('idle');
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [currentLoanAmount, setCurrentLoanAmount] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (data: LoanApplication) => {
    setStatus('analyzing');
    setError(null);
    setCurrentLoanAmount(data.loanAmount);
    
    try {
      const response = await analyzeLoanEligibility(data);
      setResult(response);
      setStatus('complete');
    } catch (err) {
      console.error(err);
      setError("Unable to process request. Please check your API key and network connection.");
      setStatus('error');
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Intro / Marketing Text */}
        {status === 'idle' && (
          <div className="text-center mb-10 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">
              Instantly Check Your <span className="text-blue-600">Loan Eligibility</span>
            </h1>
            <p className="text-lg text-slate-600">
              Our advanced AI analyzes 10+ financial parameters to predict your approval odds and provides personalized advice to secure your funding.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form */}
          <div className={`transition-all duration-500 ease-in-out ${status === 'complete' ? 'lg:col-span-4 lg:opacity-60 pointer-events-none grayscale-[0.5]' : 'lg:col-span-8 lg:col-start-3'}`}>
             <LoanForm onSubmit={handleFormSubmit} isLoading={status === 'analyzing'} />
          </div>

          {/* Right Column: Results (Only shows when complete) */}
          {status === 'complete' && result && (
            <div className="lg:col-span-8">
               <div className="mb-4 flex justify-end">
                  <button 
                    onClick={handleReset}
                    className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Check Another Loan
                  </button>
               </div>
               <ResultsView result={result} loanAmount={currentLoanAmount} />
            </div>
          )}
        </div>

        {/* Error State */}
        {status === 'error' && (
          <div className="max-w-md mx-auto mt-8 p-4 bg-red-50 border border-red-200 rounded-lg text-center animate-in fade-in">
             <p className="text-red-600 font-medium">{error || 'An unexpected error occurred.'}</p>
             <button onClick={() => setStatus('idle')} className="mt-3 text-sm underline text-red-800 hover:text-red-900">Try Again</button>
          </div>
        )}

      </main>
    </div>
  );
};

export default App;
