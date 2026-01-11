"use client";

import EstimationResult from "@/components/EstimationResult";
import StepIndicator from "@/components/StepIndicator";
import Tooltip from "@/components/Tooltip";
import {
  ADDITIONAL_OPTIONS,
  DEADLINES,
  FUNCTIONAL_FEATURES,
  PAGE_RANGES,
  SITE_TYPES,
} from "@/constants";
import {
  calculateEstimate,
  formatCurrency,
} from "@/services/estimateCalculator";
import { EstimateState } from "@/types";
import React, { useMemo, useState } from "react";

const App: React.FC = () => {
  const [step, setStep] = useState(0);
  const [state, setState] = useState<EstimateState>({
    siteType: "corporate",
    pageRange: "4-9",
    hasCMS: true,
    isResponsive: true,
    hasPhotography: false,
    selectedFeatures: [],
    selectedOptions: [],
    deadline: "standard",
  });

  const totalSteps = 7;
  const currentResult = useMemo(() => calculateEstimate(state), [state]);

  const updateState = <K extends keyof EstimateState>(
    key: K,
    value: EstimateState[K]
  ) => {
    setState((prev) => ({ ...prev, [key]: value }));
  };

  const toggleArrayItem = <K extends "selectedFeatures" | "selectedOptions">(
    key: K,
    id: string
  ) => {
    setState((prev) => {
      const current = prev[key];
      const next = current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id];
      return { ...prev, [key]: next };
    });
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, totalSteps - 1));
  const prevStep = () => setStep((s) => Math.max(s - 1, 0));

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-30 print:hidden">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">W</span>
            </div>
            <h1 className="text-lg font-bold tracking-tight text-gray-800">
              WebEsti <span className="text-blue-600">Sim</span>
            </h1>
          </div>
          <div className="text-right">
            <span className="text-xs text-gray-400 block uppercase font-bold tracking-wider">
              現在の概算目安
            </span>
            <span className="text-xl font-bold text-blue-600">
              {formatCurrency(currentResult.total)}〜
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        <div className="print:hidden">
          <StepIndicator currentStep={step} totalSteps={totalSteps} />
        </div>

        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-gray-100 min-h-[500px] flex flex-col justify-between print:border-0 print:shadow-none">
          {/* Wizard Content */}
          <div className="flex-1">
            {step === 0 && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  1. 制作したいサイトの種類を選択してください
                  <Tooltip content="サイトの種類によって、開発工数や必要な基本機能が大きく変わります。">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </Tooltip>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SITE_TYPES.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => updateState("siteType", type.id)}
                      className={`p-6 text-left rounded-2xl border-2 transition-all ${
                        state.siteType === type.id
                          ? "border-blue-500 bg-blue-50 ring-2 ring-blue-100"
                          : "border-gray-100 hover:border-blue-200 hover:bg-gray-50"
                      }`}
                    >
                      <h3 className="font-bold text-lg mb-1">{type.label}</h3>
                      <p className="text-sm text-gray-500">
                        {type.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-bold mb-6">
                  2. ページ数の目安を教えてください
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {PAGE_RANGES.map((range) => (
                    <button
                      key={range.id}
                      onClick={() => updateState("pageRange", range.id)}
                      className={`p-5 rounded-xl border-2 transition-all flex flex-col items-center justify-center ${
                        state.pageRange === range.id
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-100 hover:border-blue-200"
                      }`}
                    >
                      <span className="font-bold text-lg">{range.label}</span>
                      {range.avgPages > 0 && (
                        <span className="text-xs text-gray-400 mt-1">
                          想定: {range.avgPages}ページ
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-bold mb-8">
                  3. 基本構成・オプション
                </h2>
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-6 bg-gray-50 rounded-2xl">
                    <div>
                      <h3 className="font-bold text-lg">CMS導入 (更新機能)</h3>
                      <p className="text-sm text-gray-500">
                        お知らせや実績を自分たちで更新できるようにします。
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={state.hasCMS}
                        onChange={(e) =>
                          updateState("hasCMS", e.target.checked)
                        }
                        className="sr-only peer"
                      />
                      <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-6 bg-gray-50 rounded-2xl">
                    <div>
                      <h3 className="font-bold text-lg">スマートフォン対応</h3>
                      <p className="text-sm text-gray-500">
                        全てのデバイスで見やすく表示を最適化します (推奨)。
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={state.isResponsive}
                        onChange={(e) =>
                          updateState("isResponsive", e.target.checked)
                        }
                        className="sr-only peer"
                      />
                      <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-6 bg-gray-50 rounded-2xl">
                    <div>
                      <h3 className="font-bold text-lg">プロによる写真撮影</h3>
                      <p className="text-sm text-gray-500">
                        カメラマンがオフィスや社員の撮影を行います。
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={state.hasPhotography}
                        onChange={(e) =>
                          updateState("hasPhotography", e.target.checked)
                        }
                        className="sr-only peer"
                      />
                      <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-bold mb-6">
                  4. 必要な機能を追加してください
                </h2>
                <div className="grid grid-cols-1 gap-4">
                  {FUNCTIONAL_FEATURES.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => toggleArrayItem("selectedFeatures", f.id)}
                      className={`p-6 text-left rounded-2xl border-2 flex items-center justify-between transition-all ${
                        state.selectedFeatures.includes(f.id)
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-100 hover:border-blue-200"
                      }`}
                    >
                      <div>
                        <h3 className="font-bold text-lg">{f.label}</h3>
                        <p className="text-sm text-gray-500">{f.description}</p>
                      </div>
                      <div
                        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                          state.selectedFeatures.includes(f.id)
                            ? "bg-blue-500 border-blue-500 text-white"
                            : "border-gray-200"
                        }`}
                      >
                        {state.selectedFeatures.includes(f.id) && (
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-bold mb-6">
                  5. その他オプション・代行依頼
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {ADDITIONAL_OPTIONS.map((o) => (
                    <button
                      key={o.id}
                      onClick={() => toggleArrayItem("selectedOptions", o.id)}
                      className={`p-5 text-left rounded-2xl border-2 flex flex-col justify-between transition-all h-full ${
                        state.selectedOptions.includes(o.id)
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-100 hover:border-blue-200"
                      }`}
                    >
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-bold text-lg">{o.label}</h3>
                          <div
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                              state.selectedOptions.includes(o.id)
                                ? "bg-blue-500 border-blue-500 text-white"
                                : "border-gray-200"
                            }`}
                          >
                            {state.selectedOptions.includes(o.id) && (
                              <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            )}
                          </div>
                        </div>
                        <p className="text-xs text-gray-500">{o.description}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-bold mb-6">6. 希望納期について</h2>
                <div className="grid grid-cols-1 gap-4">
                  {DEADLINES.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => updateState("deadline", d.id)}
                      className={`p-6 text-left rounded-2xl border-2 transition-all flex justify-between items-center ${
                        state.deadline === d.id
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-100 hover:border-blue-200"
                      }`}
                    >
                      <div>
                        <h3 className="font-bold text-lg">{d.label}</h3>
                        <p className="text-sm text-gray-400">
                          {d.multiplier > 1
                            ? `※工数圧縮のため費用が${Math.round(
                                (d.multiplier - 1) * 100
                              )}%増となります。`
                            : "標準的なスケジュールでの制作です。"}
                        </p>
                      </div>
                      {state.deadline === d.id && (
                        <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 6 && (
              <EstimationResult
                state={state}
                onReset={() => {
                  setStep(0);
                  setState((s) => ({
                    ...s,
                    selectedFeatures: [],
                    selectedOptions: [],
                  }));
                }}
              />
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="mt-10 flex justify-between items-center pt-8 border-t border-gray-100 print:hidden">
            <button
              onClick={prevStep}
              disabled={step === 0}
              className={`px-6 py-3 rounded-xl font-bold transition-all ${
                step === 0
                  ? "opacity-0 pointer-events-none"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              戻る
            </button>
            {step < totalSteps - 1 ? (
              <button
                onClick={nextStep}
                className="px-10 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-95"
              >
                次へ進む
              </button>
            ) : null}
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-12 text-center text-gray-400 text-sm print:hidden">
          <p>
            © 2025 WebEsti. 開発見積りシミュレーター by Professional Solutions
          </p>
          <p className="mt-2 italic">
            ※このツールは制作費用の概算を算出するものであり、正式な見積書を構成するものではありません。
          </p>
        </div>
      </main>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
        @media print {
          body { background: white; }
          header, button, .step-indicator { display: none !important; }
        }
      `}</style>
    </div>
  );
};

export default App;
