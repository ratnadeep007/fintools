import React, { useState, useMemo } from 'react';
import CalculatorWrapper from './CalculatorWrapper';

interface EMICalculatorProps {
  onBack: () => void;
}

interface EmiResult {
  emi: number;
  totalPayment: number;
  totalInterest: number;
}

const EMICalculator: React.FC<EMICalculatorProps> = ({ onBack }) => {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [result, setResult] = useState<EmiResult | null>(null);

  const currencyFormatter = useMemo(() => new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }), []);

  const handleCalculate = () => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 12 / 100;
    const n = parseFloat(tenure) * 12;

    if (p > 0 && r >= 0 && n > 0) {
      if (r === 0) {
          const emi = p / n;
          setResult({
              emi,
              totalPayment: p,
              totalInterest: 0,
          });
          return;
      }
      const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const totalPayment = emi * n;
      const totalInterest = totalPayment - p;
      setResult({ emi, totalPayment, totalInterest });
    } else {
      setResult(null);
    }
  };

  return (
    <CalculatorWrapper title="EMI Calculator" onBack={onBack}>
      <div className="space-y-4">
        <div>
          <label htmlFor="principal" className="block text-sm font-medium text-slate-300 mb-1">Loan Amount (Principal)</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">₹</span>
            <input type="number" id="principal" value={principal} onChange={(e) => setPrincipal(e.target.value)} placeholder="e.g., 1000000" className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 pl-7 pr-4 text-white focus:ring-2 focus:ring-sky-500"/>
          </div>
        </div>
        <div>
          <label htmlFor="rate" className="block text-sm font-medium text-slate-300 mb-1">Annual Interest Rate</label>
           <div className="relative">
            <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400">%</span>
            <input type="number" id="rate" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="e.g., 8.5" className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 pl-4 pr-8 text-white focus:ring-2 focus:ring-sky-500"/>
          </div>
        </div>
        <div>
          <label htmlFor="tenure" className="block text-sm font-medium text-slate-300 mb-1">Loan Tenure (Years)</label>
          <input type="number" id="tenure" value={tenure} onChange={(e) => setTenure(e.target.value)} placeholder="e.g., 20" className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-4 text-white focus:ring-2 focus:ring-sky-500"/>
        </div>
        <button onClick={handleCalculate} className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-2 px-4 rounded-md transition-colors">
          Calculate EMI
        </button>
      </div>

      {result && (
        <div className="mt-8 bg-slate-900/50 p-6 rounded-lg">
          <div className="text-center mb-6">
            <p className="text-slate-300 text-lg">Your Monthly Payment (EMI)</p>
            <p className="text-4xl font-bold text-green-400 mt-2">{currencyFormatter.format(result.emi)}</p>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Principal Amount:</span>
              <span className="font-semibold text-white">{currencyFormatter.format(parseFloat(principal))}</span>
            </div>
             <div className="flex justify-between items-center">
              <span className="text-slate-400">Total Interest Paid:</span>
              <span className="font-semibold text-white">{currencyFormatter.format(result.totalInterest)}</span>
            </div>
             <div className="flex justify-between items-center border-t border-slate-700 pt-3 mt-2">
              <span className="text-slate-400">Total Payment:</span>
              <span className="font-bold text-white text-lg">{currencyFormatter.format(result.totalPayment)}</span>
            </div>
          </div>
        </div>
      )}
    </CalculatorWrapper>
  );
};

export default EMICalculator;