import React from 'react';

interface CalculatorWrapperProps {
  title: string;
  onBack: () => void;
  children: React.ReactNode;
}

const CalculatorWrapper: React.FC<CalculatorWrapperProps> = ({ title, onBack, children }) => {
  return (
    <div className="max-w-2xl mx-auto w-full bg-slate-800 rounded-xl p-8 border border-slate-700 shadow-2xl shadow-slate-950/50">
      <div className="relative flex items-center justify-center mb-6">
        <button
          onClick={onBack}
          className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center text-slate-400 hover:text-sky-400 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back
        </button>
        <h1 className="text-xl sm:text-2xl font-bold text-sky-400 text-center px-16">
          {title}
        </h1>
      </div>
      <div className="mt-8">{children}</div>
    </div>
  );
};

export default CalculatorWrapper;
