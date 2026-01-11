
import React from 'react';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

const steps = [
  'サイト種別',
  'ページ数',
  '基本構成',
  '機能追加',
  'オプション',
  '納期選択',
  '結果'
];

const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep, totalSteps }) => {
  return (
    <div className="w-full mb-8">
      <div className="flex justify-between items-center relative">
        <div className="absolute h-1 bg-gray-200 top-4 left-0 right-0 z-0"></div>
        <div 
          className="absolute h-1 bg-blue-600 top-4 left-0 z-0 transition-all duration-300" 
          style={{ width: `${(currentStep / (totalSteps - 1)) * 100}%` }}
        ></div>
        
        {steps.map((label, idx) => (
          <div key={idx} className="relative z-10 flex flex-col items-center">
            <div 
              className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                idx <= currentStep 
                  ? 'bg-blue-600 border-blue-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-400'
              }`}
            >
              {idx + 1}
            </div>
            <span className={`hidden md:block mt-2 text-xs font-medium ${idx <= currentStep ? 'text-blue-600' : 'text-gray-400'}`}>
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StepIndicator;
