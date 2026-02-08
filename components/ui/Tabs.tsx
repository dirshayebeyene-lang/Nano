
import React from 'react';

interface TabsTriggerProps {
  children: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}

const Tabs: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div>{children}</div>
);

const TabsList: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="border-b border-gray-200">
    <nav className="-mb-px flex space-x-8" aria-label="Tabs">
      {children}
    </nav>
  </div>
);

const TabsTrigger: React.FC<TabsTriggerProps> = ({ children, isActive, onClick }) => {
  const activeClasses = 'border-teal-500 text-teal-600';
  const inactiveClasses = 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300';
  
  return (
    <button
      onClick={onClick}
      className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${isActive ? activeClasses : inactiveClasses}`}
      aria-current={isActive ? 'page' : undefined}
    >
      {children}
    </button>
  );
};

export { Tabs, TabsList, TabsTrigger };
