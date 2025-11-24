'use client';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setActiveTab, selectActiveTab } from '../store/tokenTableSlice';

export function TokenTabs() {
  const dispatch = useAppDispatch();
  const activeTab = useAppSelector(selectActiveTab);

  const tabs: { id: typeof activeTab; label: string }[] = [
    { id: 'newPairs', label: 'New Pairs' },
    { id: 'finalStretch', label: 'Final Stretch' },
    { id: 'migrated', label: 'Migrated' },
  ];

  return (
    <div className="overflow-x-auto -mx-3 sm:mx-0 px-3 sm:px-0">
      <div className="flex gap-0.5 border-b border-gray-100 dark:border-gray-800/50 min-w-max sm:min-w-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => dispatch(setActiveTab(tab.id))}
            className={`px-4 sm:px-5 py-3 sm:py-3.5 text-xs sm:text-sm font-medium transition-all duration-200 relative whitespace-nowrap ${
              activeTab === tab.id
                ? 'text-gray-900 dark:text-gray-50'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-600 dark:bg-blue-500 rounded-t-full" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
