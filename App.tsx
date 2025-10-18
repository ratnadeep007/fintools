import React, { useState } from 'react';
import { Tool } from './types';
import CarRuleCalculator from './components/CarRuleCalculator';
import HomeRuleCalculator from './components/HomeRuleCalculator';
import EMICalculator from './components/EMICalculator';
import SalaryTaxCalculator from './components/SalaryTaxCalculator';
import CarPriceCalculator from './components/CarPriceCalculator';
import PropertyPriceCalculator from './components/PropertyPriceCalculator';

import ToolCard from './components/ToolCard';
import CarIcon from './components/icons/CarIcon';
import HomeIcon from './components/icons/HomeIcon';
import CalculatorIcon from './components/icons/CalculatorIcon';
import TaxIcon from './components/icons/TaxIcon';
import PriceTagIcon from './components/icons/PriceTagIcon';
import PropertyPriceIcon from './components/icons/PropertyPriceIcon';

const App: React.FC = () => {
  const [activeTool, setActiveTool] = useState<Tool>(Tool.None);

  const renderActiveTool = () => {
    switch (activeTool) {
      case Tool.Car:
        return <CarRuleCalculator onBack={() => setActiveTool(Tool.None)} />;
      case Tool.Home:
        return <HomeRuleCalculator onBack={() => setActiveTool(Tool.None)} />;
      case Tool.EMI:
        return <EMICalculator onBack={() => setActiveTool(Tool.None)} />;
      case Tool.SalaryTax:
        return <SalaryTaxCalculator onBack={() => setActiveTool(Tool.None)} />;
      case Tool.CarPrice:
        return <CarPriceCalculator onBack={() => setActiveTool(Tool.None)} />;
      case Tool.PropertyPrice:
        return <PropertyPriceCalculator onBack={() => setActiveTool(Tool.None)} />;
      default:
        return renderToolSelection();
    }
  };

  const renderToolSelection = () => (
    <div className="text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-sky-400 mb-4">Financial Calculators for India</h1>
      <p className="text-lg text-slate-400 mb-12 max-w-3xl mx-auto">
        Plan your finances with these essential calculators for affordability, loans, taxes, and major life purchases, all tailored for India.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <ToolCard
          icon={<TaxIcon />}
          title="Income Tax Calculator"
          description="Estimate your tax liability based on your salary under the New Tax Regime."
          onClick={() => setActiveTool(Tool.SalaryTax)}
        />
        <ToolCard
          icon={<PriceTagIcon />}
          title="Car On-Road Price"
          description="Calculate the final price of a car including GST, RTO, and insurance costs."
          onClick={() => setActiveTool(Tool.CarPrice)}
        />
        <ToolCard
          icon={<PropertyPriceIcon />}
          title="Property Purchase Cost"
          description="Estimate the total cost of buying a property, including GST and stamp duty."
          onClick={() => setActiveTool(Tool.PropertyPrice)}
        />
        <ToolCard
          icon={<CarIcon />}
          title="20/4/10 Car Buying Rule"
          description="Determine a reasonable monthly budget for your next car based on your income."
          onClick={() => setActiveTool(Tool.Car)}
        />
        <ToolCard
          icon={<HomeIcon />}
          title="28/36 Home Buying Rule"
          description="Calculate your affordable monthly mortgage payment based on your income and debts."
          onClick={() => setActiveTool(Tool.Home)}
        />
        <ToolCard
          icon={<CalculatorIcon />}
          title="EMI Calculator"
          description="Calculate the Equated Monthly Instalment for any loan type."
          onClick={() => setActiveTool(Tool.EMI)}
        />
      </div>
    </div>
  );

  return (
    <main className="min-h-screen w-full bg-slate-900 flex items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="w-full transition-all duration-300">
        {renderActiveTool()}
      </div>
    </main>
  );
};

export default App;