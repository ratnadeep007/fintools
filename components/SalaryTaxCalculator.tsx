import React, { useState, useMemo } from 'react';
import CalculatorWrapper from './CalculatorWrapper';

interface SalaryTaxCalculatorProps {
  onBack: () => void;
}

interface TaxResult {
  taxableIncome: number;
  incomeTax: number;
  cess: number;
  totalTax: number;
  netIncome: number;
}

const SalaryTaxCalculator: React.FC<SalaryTaxCalculatorProps> = ({ onBack }) => {
  const [grossSalary, setGrossSalary] = useState('');
  const [result, setResult] = useState<TaxResult | null>(null);

  const currencyFormatter = useMemo(() => new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }), []);

  const handleCalculate = () => {
    const salary = parseFloat(grossSalary);
    if (isNaN(salary) || salary < 0) {
      setResult(null);
      return;
    }

    const standardDeduction = 50000;
    const taxableIncome = Math.max(0, salary - standardDeduction);
    let incomeTax = 0;

    if (taxableIncome > 700000) { // Check for rebate
      if (taxableIncome <= 300000) {
        incomeTax = 0;
      } else if (taxableIncome <= 600000) {
        incomeTax = (taxableIncome - 300000) * 0.05;
      } else if (taxableIncome <= 900000) {
        incomeTax = 15000 + (taxableIncome - 600000) * 0.10;
      } else if (taxableIncome <= 1200000) {
        incomeTax = 45000 + (taxableIncome - 900000) * 0.15;
      } else if (taxableIncome <= 1500000) {
        incomeTax = 90000 + (taxableIncome - 1200000) * 0.20;
      } else {
        incomeTax = 150000 + (taxableIncome - 1500000) * 0.30;
      }
    }
    
    const cess = incomeTax * 0.04;
    const totalTax = incomeTax + cess;
    const netIncome = salary - totalTax;

    setResult({ taxableIncome, incomeTax, cess, totalTax, netIncome });
  };

  return (
    <CalculatorWrapper title="Income Tax Calculator" onBack={onBack}>
      <p className="text-slate-400 mb-6 text-center">
        Calculates your income tax liability based on the New Tax Regime (FY 2023-24 onwards). A standard deduction of ₹50,000 is included.
      </p>
      <div className="space-y-4">
        <div>
          <label htmlFor="gross-salary" className="block text-sm font-medium text-slate-300 mb-1">
            Gross Annual Salary
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">₹</span>
            <input
              type="number"
              id="gross-salary"
              value={grossSalary}
              onChange={(e) => setGrossSalary(e.target.value)}
              placeholder="e.g., 1200000"
              className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 pl-7 pr-4 text-white focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>
        <button
          onClick={handleCalculate}
          className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-2 px-4 rounded-md transition-colors"
        >
          Calculate Tax
        </button>
      </div>

      {result !== null && (
        <div className="mt-8 bg-slate-900/50 p-6 rounded-lg space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-slate-400">Taxable Income:</span>
            <span className="font-semibold text-white text-lg">{currencyFormatter.format(result.taxableIncome)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400">Income Tax:</span>
            <span className="font-semibold text-white">{currencyFormatter.format(result.incomeTax)}</span>
          </div>
          <div className="flex justify-between items-center border-b border-slate-700 pb-3">
            <span className="text-slate-400">Health & Education Cess (4%):</span>
            <span className="font-semibold text-white">{currencyFormatter.format(result.cess)}</span>
          </div>
          <div className="flex justify-between items-center pt-2">
            <span className="text-slate-300 font-bold text-lg">Total Tax Liability:</span>
            <span className="font-bold text-red-400 text-lg">{currencyFormatter.format(result.totalTax)}</span>
          </div>
          <div className="flex justify-between items-center border-t border-slate-700 pt-3 mt-2">
            <span className="text-slate-300 font-bold text-lg">Net Take-Home Salary:</span>
            <span className="font-bold text-green-400 text-lg">{currencyFormatter.format(result.netIncome)}</span>
          </div>
          {result.taxableIncome <= 700000 && <p className="text-xs text-slate-500 text-center pt-2">Your tax is zero due to the rebate under Section 87A for taxable income up to ₹7,00,000.</p>}
        </div>
      )}
    </CalculatorWrapper>
  );
};

export default SalaryTaxCalculator;
