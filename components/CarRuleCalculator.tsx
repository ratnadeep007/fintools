import React, { useState, useMemo } from 'react';
import CalculatorWrapper from './CalculatorWrapper';

interface CarRuleCalculatorProps {
  onBack: () => void;
}

const CarRuleCalculator: React.FC<CarRuleCalculatorProps> = ({ onBack }) => {
  const [income, setIncome] = useState('');
  const [maxPayment, setMaxPayment] = useState<number | null>(null);

  const currencyFormatter = useMemo(() => new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }), []);

  const handleCalculate = () => {
    const numericIncome = parseFloat(income);
    if (!isNaN(numericIncome) && numericIncome > 0) {
      setMaxPayment(numericIncome * 0.1);
    } else {
      setMaxPayment(null);
    }
  };

  return (
    <CalculatorWrapper title="20/4/10 Car Buying Rule" onBack={onBack}>
      <p className="text-slate-400 mb-6 text-center">
        This rule suggests a 20% down payment, a 4-year loan term, and spending no more than 10% of your gross monthly income on car-related expenses (payment, insurance, fuel).
      </p>
      <div className="space-y-4">
        <div>
          <label htmlFor="income" className="block text-sm font-medium text-slate-300 mb-1">
            Gross Monthly Income
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">₹</span>
            <input
              type="number"
              id="income"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              placeholder="e.g., 50000"
              className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 pl-7 pr-4 text-white focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
            />
          </div>
        </div>
        <button
          onClick={handleCalculate}
          className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-2 px-4 rounded-md transition-colors"
        >
          Calculate Max Payment
        </button>
      </div>

      {maxPayment !== null && (
        <div className="mt-8 text-center bg-slate-900/50 p-6 rounded-lg">
          <p className="text-slate-300 text-lg">Your maximum recommended monthly car payment is:</p>
          <p className="text-4xl font-bold text-green-400 mt-2">
            {currencyFormatter.format(maxPayment)}
          </p>
          <p className="text-sm text-slate-500 mt-2">(10% of your gross monthly income)</p>
        </div>
      )}
    </CalculatorWrapper>
  );
};

export default CarRuleCalculator;