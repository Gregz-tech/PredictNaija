'use client';

import { useState } from 'react';

export default function DemoToggle() {
  const [isDemoMode, setIsDemoMode] = useState(true);

  return (
    <div className="fixed top-4 right-4 z-50">
      <div className="bg-yellow-100 border border-yellow-400 rounded-lg p-3 shadow-lg">
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${isDemoMode ? 'bg-green-500' : 'bg-gray-400'}`}></div>
          <span className="text-sm font-medium text-yellow-800">
            {isDemoMode ? '🔹 DEMO MODE' : '🔸 LIVE MODE'}
          </span>
          <button
            onClick={() => setIsDemoMode(!isDemoMode)}
            className="text-xs bg-yellow-500 hover:bg-yellow-600 text-white px-2 py-1 rounded transition-colors"
          >
            {isDemoMode ? 'Switch to Live' : 'Switch to Demo'}
          </button>
        </div>
        <p className="text-xs text-yellow-700 mt-1">
          {isDemoMode ? 'Using mock data for demonstration' : 'Connecting to real backend APIs'}
        </p>
      </div>
    </div>
  );
}