import React, { useState, useMemo, useEffect } from 'react';
import CalculatorWrapper from './CalculatorWrapper';

interface PropertyPriceCalculatorProps {
  onBack: () => void;
}

interface PriceResult {
  baseCost: number;
  gst: number;
  stampDutyAmount: number;
  regFeeAmount: number;
  totalCost: number;
}

interface StateRates {
  stampDuty: string;
  regFee: string;
}

interface StateData {
  name: string;
  under_construction: StateRates;
  ready_to_move: StateRates;
}

const INDIAN_STATES: StateData[] = [
  { name: 'Select State', under_construction: { stampDuty: '', regFee: '' }, ready_to_move: { stampDuty: '', regFee: '' } },
  { name: 'Delhi', under_construction: { stampDuty: '6', regFee: '1' }, ready_to_move: { stampDuty: '6', regFee: '1' } },
  { name: 'Haryana', under_construction: { stampDuty: '7', regFee: '1' }, ready_to_move: { stampDuty: '7', regFee: '1' } },
  { name: 'Karnataka', under_construction: { stampDuty: '5.6', regFee: '1' }, ready_to_move: { stampDuty: '5.6', regFee: '1' } },
  { name: 'Maharashtra', under_construction: { stampDuty: '6', regFee: '1' }, ready_to_move: { stampDuty: '6', regFee: '1' } },
  { name: 'Tamil Nadu', under_construction: { stampDuty: '7', regFee: '4' }, ready_to_move: { stampDuty: '7', regFee: '4' } },
  { name: 'Telangana', under_construction: { stampDuty: '4', regFee: '2' }, ready_to_move: { stampDuty: '4', regFee: '2' } },
  { name: 'Uttar Pradesh', under_construction: { stampDuty: '7', regFee: '1' }, ready_to_move: { stampDuty: '7', regFee: '1' } },
  { name: 'West Bengal', under_construction: { stampDuty: '4', regFee: '1' }, ready_to_move: { stampDuty: '6', regFee: '1' } },
];


const PropertyPriceCalculator: React.FC<PropertyPriceCalculatorProps> = ({ onBack }) => {
  const [propertyValue, setPropertyValue] = useState('');
  const [stampDuty, setStampDuty] = useState('');
  const [regFee, setRegFee] = useState('');
  const [propertyType, setPropertyType] = useState('ready');
  const [selectedState, setSelectedState] = useState('Select State');
  const [result, setResult] = useState<PriceResult | null>(null);

  const currencyFormatter = useMemo(() => new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }), []);
  
  useEffect(() => {
    if (selectedState !== 'Select State') {
      const stateData = INDIAN_STATES.find(state => state.name === selectedState);
      if (stateData) {
        const rates = propertyType === 'under-construction' ? stateData.under_construction : stateData.ready_to_move;
        setStampDuty(rates.stampDuty);
        setRegFee(rates.regFee);
      }
    } else {
        setStampDuty('');
        setRegFee('');
    }
  }, [selectedState, propertyType]);


  const handleCalculate = () => {
    const value = parseFloat(propertyValue);
    const sd = parseFloat(stampDuty);
    const rf = parseFloat(regFee) || 0;

    if (isNaN(value) || value <= 0 || isNaN(sd) || sd < 0) {
      setResult(null);
      return;
    }

    const gst = propertyType === 'under-construction' ? value * 0.05 : 0;
    const stampDutyAmount = value * (sd / 100);
    const regFeeAmount = value * (rf / 100);
    const totalCost = value + gst + stampDutyAmount + regFeeAmount;

    setResult({ baseCost: value, gst, stampDutyAmount, regFeeAmount, totalCost });
  };

  return (
    <CalculatorWrapper title="Property Purchase Cost Calculator" onBack={onBack}>
      <p className="text-slate-400 mb-6 text-center">
        Calculate the total cost of acquiring a property, including taxes, stamp duty, and registration fees.
      </p>
      <div className="space-y-4">
        <div>
          <label htmlFor="property-value" className="block text-sm font-medium text-slate-300 mb-1">Agreement Value of Property</label>
          <div className="relative"><span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">₹</span><input type="number" id="property-value" value={propertyValue} onChange={(e) => setPropertyValue(e.target.value)} placeholder="e.g., 5000000" className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 pl-7 pr-4 text-white focus:ring-2 focus:ring-sky-500"/></div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Property Status</label>
          <div className="flex items-center bg-slate-700 border border-slate-600 rounded-md p-1"><button onClick={() => setPropertyType('ready')} className={`w-1/2 py-1.5 rounded ${propertyType === 'ready' ? 'bg-sky-600' : ''}`}>Ready to Move</button><button onClick={() => setPropertyType('under-construction')} className={`w-1/2 py-1.5 rounded ${propertyType === 'under-construction' ? 'bg-sky-600' : ''}`}>Under Construction</button></div>
        </div>
        <div>
           <label htmlFor="state-select" className="block text-sm font-medium text-slate-300 mb-1">State (to auto-fill fees)</label>
           <select id="state-select" value={selectedState} onChange={(e) => setSelectedState(e.target.value)} className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white focus:ring-2 focus:ring-sky-500">
            {INDIAN_STATES.map(state => (
              <option key={state.name} value={state.name}>{state.name}</option>
            ))}
           </select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="stamp-duty" className="block text-sm font-medium text-slate-300 mb-1">Stamp Duty</label>
            <div className="relative"><span className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400">%</span><input type="number" id="stamp-duty" value={stampDuty} onChange={(e) => setStampDuty(e.target.value)} placeholder="e.g., 6" className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 pl-4 pr-8 text-white focus:ring-2 focus:ring-sky-500"/></div>
          </div>
          <div>
            <label htmlFor="reg-fee" className="block text-sm font-medium text-slate-300 mb-1">Registration Fee</label>
            <div className="relative"><span className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400">%</span><input type="number" id="reg-fee" value={regFee} onChange={(e) => setRegFee(e.target.value)} placeholder="e.g., 1" className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 pl-4 pr-8 text-white focus:ring-2 focus:ring-sky-500"/></div>
          </div>
        </div>
        <button onClick={handleCalculate} className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-2 px-4 rounded-md transition-colors">Calculate Total Cost</button>
      </div>

      {result && (
        <div className="mt-8 bg-slate-900/50 p-6 rounded-lg">
          <div className="text-center mb-6"><p className="text-slate-300 text-lg">Total Property Cost</p><p className="text-4xl font-bold text-green-400 mt-2">{currencyFormatter.format(result.totalCost)}</p></div>
          <div className="space-y-3">
            <div className="flex justify-between items-center"><span className="text-slate-400">Agreement Value:</span><span className="font-semibold text-white">{currencyFormatter.format(result.baseCost)}</span></div>
            <div className="flex justify-between items-center"><span className="text-slate-400">GST (5% for under-construction):</span><span className="font-semibold text-white">{currencyFormatter.format(result.gst)}</span></div>
            <div className="flex justify-between items-center"><span className="text-slate-400">Stamp Duty:</span><span className="font-semibold text-white">{currencyFormatter.format(result.stampDutyAmount)}</span></div>
            <div className="flex justify-between items-center"><span className="text-slate-400">Registration Fee:</span><span className="font-semibold text-white">{currencyFormatter.format(result.regFeeAmount)}</span></div>
          </div>
        </div>
      )}
    </CalculatorWrapper>
  );
};

export default PropertyPriceCalculator;