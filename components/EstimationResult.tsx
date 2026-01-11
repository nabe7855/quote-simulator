
import React from 'react';
import { EstimateState, CalculationResult } from '../types';
import { calculateEstimate, formatCurrency } from '../services/estimateCalculator';

interface EstimationResultProps {
  state: EstimateState;
  onReset: () => void;
}

const EstimationResult: React.FC<EstimationResultProps> = ({ state, onReset }) => {
  const result = calculateEstimate(state);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="animate-fade-in print:p-0">
      <div className="bg-white border-2 border-blue-100 rounded-2xl p-8 shadow-xl mb-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">概算見積り結果</h2>
          <p className="text-gray-500">選択いただいた内容に基づく試算結果です</p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-10">
          <div className="text-center">
            <span className="text-sm text-gray-400 block mb-1">想定予算レンジ</span>
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold text-blue-600">
                {formatCurrency(result.minTotal)}
              </span>
              <span className="text-xl text-gray-300">〜</span>
              <span className="text-3xl font-bold text-blue-600">
                {formatCurrency(result.maxTotal)}
              </span>
            </div>
            <p className="text-sm text-gray-400 mt-2">（税込想定目安）</p>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8">
          <h3 className="text-lg font-bold text-gray-700 mb-4">費用内訳（想定）</h3>
          <div className="space-y-4">
            {result.breakdown.map((item, idx) => (
              <div key={idx} className="flex justify-between items-start pb-4 border-b border-gray-50 last:border-0">
                <div>
                  <p className="font-medium text-gray-800">{item.label}</p>
                  {item.description && <p className="text-xs text-gray-500 mt-1">{item.description}</p>}
                </div>
                <span className="font-semibold text-gray-700 whitespace-nowrap ml-4">
                  {formatCurrency(item.price)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 bg-blue-50 p-6 rounded-xl border border-blue-100">
          <p className="text-xs text-blue-700 leading-relaxed">
            ※ 本見積りは、提供いただいた基本情報に基づく概算シミュレーションです。詳細な要件やデザインのご要望により金額は変動します。正確な御見積りが必要な場合は、個別にお問い合わせください。
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center print:hidden">
        <button 
          onClick={handlePrint}
          className="px-8 py-3 bg-gray-800 text-white rounded-xl font-bold hover:bg-gray-700 transition-all shadow-lg flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 00-2 2h2m2 4h10a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
          PDF / 印刷する
        </button>
        <button 
          onClick={onReset}
          className="px-8 py-3 bg-white text-gray-600 border border-gray-200 rounded-xl font-bold hover:bg-gray-50 transition-all"
        >
          最初からやり直す
        </button>
      </div>
    </div>
  );
};

export default EstimationResult;
