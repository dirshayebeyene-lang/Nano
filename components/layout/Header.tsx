
import React from 'react';
import AcsoLogo from '../../assets/AcsoLogo';
import EcydoLogo from '../../assets/EcydoLogo';
import NewaLogo from '../../assets/NewaLogo';
import ProgynistLogo from '../../assets/ProgynistLogo';
import EthiopiaFlag from '../../assets/EthiopiaFlag';

interface HeaderProps {
    filters: { quarter: string };
    onFilterChange: (name: string, value: string) => void;
}

const HeaderLogo: React.FC<{ children: React.ReactNode; href?: string; label: string; }> = ({ children, href, label }) => (
    <a href={href} aria-label={`Link to ${label} section`} className="h-8 w-auto flex items-center justify-center p-1 border border-transparent hover:border-gray-300 rounded-md transition-colors">
        {children}
    </a>
);


const Header: React.FC<HeaderProps> = ({ filters, onFilterChange }) => {
  return (
    <header className="bg-white shadow-md z-10">
      <div className="p-2 border-b bg-gray-50">
        <div className="flex justify-center items-center space-x-4">
            <HeaderLogo href="#partner-ACSO" label="ACSO"><AcsoLogo className="h-full" /></HeaderLogo>
            <HeaderLogo href="#partner-ECYDO" label="ECYDO"><EcydoLogo className="h-full" /></HeaderLogo>
            <HeaderLogo href="#partner-NEWA" label="NEWA"><NewaLogo className="h-full" /></HeaderLogo>
            <HeaderLogo href="#partner-PROGYNIST" label="PROGYNIST"><ProgynistLogo className="h-full" /></HeaderLogo>
            <HeaderLogo label="Ethiopia"><EthiopiaFlag className="h-full" /></HeaderLogo>
        </div>
      </div>
      <div className="p-4 flex flex-wrap justify-between items-center">
        <div>
            <h1 className="text-2xl font-bold text-gray-800">VCP Ethiopia Dashboard — Championing Gender Equality Together</h1>
        </div>
        <div>
            <label htmlFor="quarter-selector" className="sr-only">Select Quarter</label>
            <select 
                id="quarter-selector" 
                name="quarter"
                value={filters.quarter}
                onChange={(e) => onFilterChange('quarter', e.target.value)}
                className="mt-1 block pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm rounded-md"
            >
                <option>Q1 2025</option>
                <option>Q2 2025</option>
                <option>Q3 2025</option>
                <option>Q4 2025</option>
            </select>
        </div>
      </div>
    </header>
  );
};

export default Header;
