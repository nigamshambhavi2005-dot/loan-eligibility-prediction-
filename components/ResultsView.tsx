import React from 'react';
import { PredictionResponse } from '../types';
import { CheckCircle, XCircle, AlertTriangle, TrendingUp, ShieldAlert, BadgeCheck } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

interface ResultsViewProps {
  result: PredictionResponse;
  loanAmount: number;
}

export const ResultsView: React.FC<ResultsViewProps> = ({ result, loanAmount }) => {
  const isEligible = result.isEligible;
  
  // Data for Gauge Chart (Risk Score)
  const riskData = [
    { name: 'Risk', value: 100 - result.confidenceScore },
    { name: 'Safety', value: result.confidenceScore },
  ];
  
  const COLORS = isEligible ? ['#cbd5e1', '#10b981'] : ['#ef4444', '#cbd5e1']; // Red for risk if not eligible, Green for safety if eligible

  // Data for Loan Comparison
  const comparisonData = [
    {
      name: 'Requested',
      amount: loanAmount,
    },
    {
      name: 'Max Recommended',
      amount: result.maxLoanAmount,
    },
  ];

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-700 fade-in">
      
      {/* Main Status Card */}
      <div className={`rounded-2xl shadow-lg border-2 overflow-hidden ${isEligible ? 'bg-emerald-50 border-emerald-100' : 'bg-red-50 border-red-100'}`}>
        <div className="p-8 text-center">
            <div className="mx-auto flex items-center justify-center w-20 h-20 rounded-full bg-white shadow-sm mb-4">
                {isEligible ? (
                    <CheckCircle className="w-12 h-12 text-emerald-500" />
                ) : (
                    <XCircle className="w-12 h-12 text-red-500" />
                )}
            </div>
            <h2 className={`text-3xl font-bold mb-2 ${isEligible ? 'text-emerald-800' : 'text-red-800'}`}>
                {isEligible ? "Loan Approved" : "Loan Rejected"}
            </h2>
            <p className={`text-lg font-medium ${isEligible ? 'text-emerald-600' : 'text-red-600'}`}>
                Based on our AI analysis, you are {isEligible ? "eligible" : "not eligible"} for this loan.
            </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Confidence/Risk Score */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <ShieldAlert className="w-32 h-32 text-slate-800" />
            </div>
            <h3 className="text-slate-500 font-semibold mb-4 z-10">Approval Probability Score</h3>
            <div className="w-48 h-48 z-10 relative">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                    <Pie
                        data={riskData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        startAngle={180}
                        endAngle={0}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                    >
                        {riskData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
                    <span className="text-4xl font-bold text-slate-800">{result.confidenceScore}%</span>
                    <span className="text-xs text-slate-500 uppercase font-bold tracking-wide">{result.riskLevel} RISK</span>
                </div>
            </div>
            <p className="text-sm text-center text-slate-500 mt-2 max-w-xs z-10">
                A higher score indicates a stronger financial profile and lower default risk.
            </p>
        </div>

        {/* Loan Amount Comparison */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
             <div className="flex justify-between items-center mb-6">
                <h3 className="text-slate-500 font-semibold">Capacity Analysis</h3>
                <TrendingUp className="w-5 h-5 text-slate-400" />
             </div>
             <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={comparisonData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                        <XAxis type="number" hide />
                        <YAxis type="category" dataKey="name" width={100} tick={{fontSize: 12}} />
                        <Tooltip 
                            cursor={{fill: 'transparent'}}
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Bar dataKey="amount" radius={[0, 4, 4, 0]} barSize={32}>
                            {comparisonData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={index === 0 ? '#64748b' : '#3b82f6'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
             </div>
             <div className="mt-4 text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100">
                {result.maxLoanAmount > loanAmount ? (
                    <span className="flex items-center gap-2 text-emerald-700 font-medium">
                        <BadgeCheck className="w-4 h-4" />
                        You have room to borrow more safely.
                    </span>
                ) : (
                    <span className="flex items-center gap-2 text-amber-700 font-medium">
                        <AlertTriangle className="w-4 h-4" />
                        Requested amount exceeds recommended limit.
                    </span>
                )}
             </div>
        </div>
      </div>

      {/* Analysis Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <span className="w-2 h-6 bg-blue-500 rounded-full"></span>
                Key Factors
            </h3>
            <ul className="space-y-3">
                {result.reasoning.map((reason, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-slate-600 text-sm">
                        <div className="mt-1 min-w-[6px] h-[6px] rounded-full bg-blue-400"></div>
                        {reason}
                    </li>
                ))}
            </ul>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <span className="w-2 h-6 bg-emerald-500 rounded-full"></span>
                Recommendations
            </h3>
            <ul className="space-y-3">
                {result.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-slate-600 text-sm">
                        <div className="mt-1 min-w-[6px] h-[6px] rounded-full bg-emerald-400"></div>
                        {rec}
                    </li>
                ))}
            </ul>
        </div>
      </div>

    </div>
  );
};
