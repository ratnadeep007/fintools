import React, { useState, useMemo } from 'react';
import CalculatorWrapper from './CalculatorWrapper';

interface HomeRuleCalculatorProps {
  onBack: () => void;
}

interface HomeResult {
  frontEnd: number;
  backEnd: number;
  final: number;
}

const HomeRuleCalculator: React.FC<HomeRuleCalculatorProps> = ({ onBack }) => {
  const [income, setIncome] = useState('');
  const [debt, setDebt] = useState('');
  const [result, setResult] = useState<HomeResult | null>(null);
  
  const currencyFormatter = useMemo(() => new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }), []);

  const handleCalculate = () => {
    const numericIncome = parseFloat(income);
    const numericDebt = parseFloat(debt) || 0;

    if (!isNaN(numericIncome) && numericIncome > 0) {
      const frontEnd = numericIncome * 0.28;
      const backEnd = numericIncome * 0.36 - numericDebt;
      setResult({
        frontEnd,
        backEnd,
        final: Math.min(frontEnd, backEnd),
      });
    } else {
      setResult(null);
    }
  };

  return (
    <CalculatorWrapper title="28/36 Home Buying Rule" onBack={onBack}>
      <p className="text-slate-400 mb-6 text-center">
        Lenders recommend your monthly housing costs (PITI) shouldn't exceed 28% of your gross income, and total debt shouldn't exceed 36%.
      </p>
      <div className="space-y-4">
        <div>
          <label htmlFor="income" className="block text-sm font-medium text-slate-300 mb-1">Gross Monthly Income</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">₹</span>
            <input
              type="number" id="income" value={income} onChange={(e) => setIncome(e.target.value)}
              placeholder="e.g., 75000"
              className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 pl-7 pr-4 text-white focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>
        <div>
          <label htmlFor="debt" className="block text-sm font-medium text-slate-300 mb-1">Total Monthly Debt Payments</label>
           <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">₹</span>
            <input
              type="number" id="debt" value={debt} onChange={(e) => setDebt(e.target.value)}
              placeholder="Car loans, student loans, etc."
              className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 pl-7 pr-4 text-white focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>
        <button onClick={handleCalculate} className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-2 px-4 rounded-md transition-colors">
          Calculate Affordable Payment
        </button>
      </div>

      {result && result.final > 0 && (
        <div className="mt-8 bg-slate-900/50 p-6 rounded-lg space-y-4">
          <div className="flex justify-between items-center border-b border-slate-700 pb-2">
            <span className="text-slate-400">Max Payment (28% Rule):</span>
            <span className="font-semibold text-white text-lg">{currencyFormatter.format(result.frontEnd)}</span>
          </div>
          <div className="flex justify-between items-center border-b border-slate-700 pb-2">
            <span className="text-slate-400">Max Payment (36% Rule):</span>
            <span className="font-semibold text-white text-lg">{currencyFormatter.format(result.backEnd)}</span>
          </div>
          <div className="text-center pt-4">
            <p className="text-slate-300 text-lg">Your recommended maximum monthly housing payment is:</p>
            <p className="text-4xl font-bold text-green-400 mt-2">{currencyFormatter.format(result.final)}</p>
          </div>
        </div>
      )}
      {result && result.final <= 0 && (
         <div className="mt-8 text-center bg-red-900/50 p-6 rounded-lg">
            <p className="text-red-300 text-lg">Based on the 36% rule, your current debt level is too high to afford a new housing payment.</p>
         </div>
      )}
    </CalculatorWrapper>
  );
};

export default HomeRuleCalculator;