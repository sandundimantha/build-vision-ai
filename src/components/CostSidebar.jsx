import React from 'react';
import { useProject } from '../context/ProjectContext';

export default function CostSidebar() {
  const { materials, totalCost, budgetLimit, warnings } = useProject();
  const budgetStatus = totalCost <= budgetLimit ? 'Within Budget' : 'Over Budget';

  // Format currency helper
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  return (
    <aside className="w-1/4 min-w-[280px] bg-white border-r border-gray-200 p-6 flex flex-col justify-between h-[calc(100vh-73px)] shadow-sm">
      {/* Upper Section */}
      <div className="flex-1 overflow-y-auto pr-1">
        {/* Title */}
        <h2 className="text-lg font-bold text-[#1E3A8A] mb-4 flex items-center space-x-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <span>Live Cost Estimation</span>
        </h2>

        {/* Total Cost Display Card - Highlighted Blue Box */}
        <div className="bg-blue-50 rounded-xl p-5 border border-blue-200 shadow-sm mb-6 flex flex-col justify-center">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-[#1E3A8A] uppercase tracking-wider">Total Est. Budget</span>
            {budgetStatus && (
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                {budgetStatus}
              </span>
            )}
          </div>
          <span className="text-3xl font-extrabold text-[#1E3A8A] mt-1.5">
            {formatCurrency(totalCost)}
          </span>
        </div>

        {/* Materials List */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Material Breakdown</h3>
          {materials.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100 hover:border-[#1E3A8A]/20 transition-all duration-200"
            >
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-gray-700">{item.name}</span>
                <span className="text-xs text-gray-400">Qty: {item.quantity} {item.unit}</span>
              </div>
              <span className="text-sm font-bold text-[#1E3A8A]">
                {formatCurrency(item.price)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Warning Box at bottom - Coral Red (bg-red-50, border-red-500) */}
      {warnings && warnings.length > 0 && (
        <div className="mt-6 p-4 bg-red-50 border border-red-500 rounded-xl space-y-3 shrink-0">
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5 text-red-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <h4 className="text-xs font-bold text-red-700 uppercase tracking-wider">UDA Alerts</h4>
          </div>
          <div className="space-y-1.5">
            {warnings.map((warn) => (
              <p key={warn.id} className="text-[10px] text-red-600 font-semibold leading-relaxed border-l-2 border-red-300 pl-2">
                {warn.message}
              </p>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}

