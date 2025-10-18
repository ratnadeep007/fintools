import React, { useState, useMemo } from 'react';
import CalculatorWrapper from './CalculatorWrapper';

interface CarPriceCalculatorProps {
  onBack: () => void;
}

interface CarPriceResult {
  exShowroom: number;
  gstAmount: number;
  rtoAmount: number;
  onRoadPrice: number;
}

const GST_RATES: { [key: string]: number } = {
  'hatchback': 0.29, // 28% GST + 1% Cess
  'suv': 0.45, // 28% GST + 17% Cess (average)
  'luxury': 0.50, // 28% GST + 22% Cess
  'ev': 0.05,
};

const CarPriceCalculator: React.FC<CarPriceCalculatorProps> = ({ onBack }) => {
  const [exShowroom, setExShowroom] = useState('');
  const [rtoPercent, setRtoPercent] = useState('');
  const [insurance, setInsurance] = useState('');
  const [carType, setCarType] = useState('hatchback');
  const [result, setResult] = useState<CarPriceResult | null>(null);

  const currencyFormatter = useMemo(() => new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }), []);

  const handleCalculate = () => {
    const price = parseFloat(exShowroom);
    const rto = parseFloat(rtoPercent);
    const ins = parseFloat(insurance) || 0;

    if (isNaN(price) || price <= 0 || isNaN(rto) || rto < 0) {
      setResult(null);
      return;
    }
    
    // Note: In India, GST is usually included in the ex-showroom price. This calculator estimates it for transparency.
    const priceBeforeGst = price / (1 + GST_RATES[carType]);
    const gstAmount = price - priceBeforeGst;
    const rtoAmount = price * (rto / 100);
    const onRoadPrice = price + rtoAmount + ins;

    setResult({ exShowroom: price, gstAmount, rtoAmount, onRoadPrice });
  };

  return (
    <CalculatorWrapper title="Car On-Road Price Calculator" onBack={onBack}>
      <p className="text-slate-400 mb-6 text-center">
        Estimate the final on-road price of a new car by adding taxes and other charges to the ex-showroom price.
      </p>
      <div className="space-y-4">
        <div>
          <label htmlFor="ex-showroom" className="block text-sm font-medium text-slate-300 mb-1">Ex-Showroom Price</label>
          <div className="relative"><span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">₹</span><input type="number" id="ex-showroom" value={exShowroom} onChange={(e) => setExShowroom(e.target.value)} placeholder="e.g., 800000" className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 pl-7 pr-4 text-white focus:ring-2 focus:ring-sky-500"/></div>
        </div>
        <div>
          <label htmlFor="car-type" className="block text-sm font-medium text-slate-300 mb-1">Car Type (for GST estimate)</label>
          <select id="car-type" value={carType} onChange={(e) => setCarType(e.target.value)} className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white focus:ring-2 focus:ring-sky-500"><option value="hatchback">Hatchback / Compact</option><option value="suv">SUV / Compact SUV</option><option value="luxury">Luxury / Large SUV</option><option value="ev">Electric Vehicle (EV)</option></select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="rto" className="block text-sm font-medium text-slate-300 mb-1">RTO / Registration</label>
            <div className="relative"><span className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400">%</span><input type="number" id="rto" value={rtoPercent} onChange={(e) => setRtoPercent(e.target.value)} placeholder="e.g., 10" className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 pl-4 pr-8 text-white focus:ring-2 focus:ring-sky-500"/></div>
          </div>
          <div>
            <label htmlFor="insurance" className="block text-sm font-medium text-slate-300 mb-1">Insurance</label>
            <div className="relative"><span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">₹</span><input type="number" id="insurance" value={insurance} onChange={(e) => setInsurance(e.target.value)} placeholder="e.g., 45000" className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 pl-7 pr-4 text-white focus:ring-2 focus:ring-sky-500"/></div>
          </div>
        </div>
        <button onClick={handleCalculate} className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-2 px-4 rounded-md transition-colors">Calculate On-Road Price</button>
      </div>

      {result && (
        <div className="mt-8 bg-slate-900/50 p-6 rounded-lg">
          <div className="text-center mb-6">
            <p className="text-slate-300 text-lg">Estimated On-Road Price</p>
            <p className="text-4xl font-bold text-green-400 mt-2">{currencyFormatter.format(result.onRoadPrice)}</p>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center"><span className="text-slate-400">Ex-Showroom Price:</span><span className="font-semibold text-white">{currencyFormatter.format(result.exShowroom)}</span></div>
            <div className="flex justify-between items-center"><span className="text-slate-400">Estimated GST + Cess:</span><span className="font-semibold text-white">{currencyFormatter.format(result.gstAmount)}</span></div>
            <div className="flex justify-between items-center"><span className="text-slate-400">RTO Charges:</span><span className="font-semibold text-white">{currencyFormatter.format(result.rtoAmount)}</span></div>
            <div className="flex justify-between items-center"><span className="text-slate-400">Insurance:</span><span className="font-semibold text-white">{currencyFormatter.format(parseFloat(insurance) || 0)}</span></div>
          </div>
        </div>
      )}
    </CalculatorWrapper>
  );
};

export default CarPriceCalculator;
