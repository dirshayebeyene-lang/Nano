
import React, { useRef } from 'react';
import { PARTNERS, THEMES } from '../../constants';
import { GoogleDriveIcon } from '../../icons';
import { Volunteer } from '../../types';

interface DashboardControlsProps {
  onFileUpload: (files: FileList | null) => void;
  onProcessDocuments: () => void;
  onDriveConnect: () => void;
  onShowActionList: () => void;
  isDriveConfigured: boolean;
  uploadedFileCount: number;
  isLoading: boolean;
  filters: Record<string, string>;
  onFilterChange: (name: string, value: string) => void;
  exportData: Volunteer[];
}

const DashboardControls: React.FC<DashboardControlsProps> = ({ 
    onFileUpload, 
    onProcessDocuments, 
    onDriveConnect, 
    onShowActionList,
    isDriveConfigured,
    uploadedFileCount, 
    isLoading,
    filters,
    onFilterChange,
    exportData,
}) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFilterInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        onFilterChange(e.target.name, e.target.value);
    };

    const handleExportCsv = () => {
        if (exportData.length === 0) {
            alert("No data available to export.");
            return;
        }
        const headers = Object.keys(exportData[0]).join(',');
        const rows = exportData.map(row => 
            Object.values(row).map(value => 
                `"${String(value).replace(/"/g, '""')}"`
            ).join(',')
        );
        const csvContent = [headers, ...rows].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        if (link.href) {
            URL.revokeObjectURL(link.href);
        }
        const url = URL.createObjectURL(blob);
        link.href = url;
        link.setAttribute('download', 'vcp_ethiopia_volunteers_export.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleExportPdf = () => {
        window.print();
    };

    return (
        <div className="bg-white p-4 rounded-lg shadow space-y-4">
            {/* Global Filter Bar */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 items-end">
                <div>
                     <label htmlFor="partner" className="block text-sm font-medium text-gray-700">Partner</label>
                     <select id="partner" name="partner" value={filters.partner} onChange={handleFilterInputChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm rounded-md">
                        <option>All</option>
                        {PARTNERS.map(partner => <option key={partner}>{partner}</option>)}
                     </select>
                </div>
                <div>
                     <label htmlFor="theme" className="block text-sm font-medium text-gray-700">Theme</label>
                     <select id="theme" name="theme" value={filters.theme} onChange={handleFilterInputChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm rounded-md">
                        <option>All</option>
                        {THEMES.map(theme => <option key={theme}>{theme}</option>)}
                     </select>
                </div>
                 <div>
                    <label htmlFor="risk" className="block text-sm font-medium text-gray-700">Risk Level</label>
                    <select id="risk" name="risk" value={filters.risk} onChange={handleFilterInputChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm rounded-md">
                        <option>All</option>
                        <option>Low</option>
                        <option>Med</option>
                        <option>High</option>
                        <option>Critical</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="mandate" className="block text-sm font-medium text-gray-700">Mandate</label>
                    <select id="mandate" name="mandate" value={filters.mandate} onChange={handleFilterInputChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm rounded-md">
                        <option>All</option>
                        <option>MEAL</option>
                        <option>GE</option>
                        <option>ESA</option>
                        <option>RMA</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="mandate-status" className="block text-sm font-medium text-gray-700">Mandate Status</label>
                    <select id="mandate-status" name="mandateStatus" value={filters.mandateStatus} onChange={handleFilterInputChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm rounded-md">
                        <option value="All">All</option>
                        <option value="COMPLETED">Completed</option>
                        <option value="ACTIVE">Ongoing</option>
                        <option value="PLANNED">Planned</option>
                    </select>
                </div>
                <div className="lg:col-span-1">
                    <label htmlFor="search-box" className="block text-sm font-medium text-gray-700">Search</label>
                    <input id="search-box" name="search" type="search" placeholder="evidence, outputs..." value={filters.search} onChange={handleFilterInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm" />
                </div>
            </div>

            {/* Button Row */}
            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-gray-200">
                <div className="flex flex-wrap gap-2">
                    <div className="relative">
                        <button onClick={handleUploadClick} disabled={isLoading} className="bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 px-4 rounded-lg shadow transition duration-150 ease-in-out flex items-center disabled:bg-teal-300 disabled:cursor-not-allowed">
                            Upload File
                        </button>
                        <input type="file" ref={fileInputRef} onChange={(e) => onFileUpload(e.target.files)} className="hidden" multiple accept=".pdf,.doc,.docx,.txt,.csv,.mp3,.wav,.ogg" />
                        {uploadedFileCount > 0 && <span className="absolute -top-2 -right-2 flex h-5 w-5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span><span className="relative inline-flex rounded-full h-5 w-5 bg-teal-500 text-white text-xs items-center justify-center">{uploadedFileCount}</span></span>}
                    </div>
                     <button 
                        onClick={onDriveConnect} 
                        disabled={isLoading || !isDriveConfigured} 
                        className="bg-white hover:bg-gray-100 text-gray-800 font-semibold py-2 px-4 rounded-lg shadow border border-gray-300 transition duration-150 ease-in-out flex items-center gap-2 disabled:bg-gray-200 disabled:cursor-not-allowed disabled:text-gray-400"
                        title={!isDriveConfigured ? "Please configure API_KEY and CLIENT_ID in config.ts to enable Google Drive" : "Select Files from Google Drive"}
                     >
                        <GoogleDriveIcon />
                        {isLoading ? 'Connecting...' : 'Select from Drive'}
                    </button>
                    {uploadedFileCount > 0 && (
                        <button onClick={onProcessDocuments} disabled={isLoading} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow disabled:bg-green-300 disabled:cursor-not-allowed transition duration-150 ease-in-out flex items-center">
                            {isLoading ? 'Processing...' : `Rebuild`}
                        </button>
                    )}
                    <button onClick={handleExportPdf} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-lg shadow">Export PDF</button>
                    <button onClick={handleExportCsv} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-lg shadow">Export CSV</button>
                    <button onClick={onShowActionList} className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded-lg shadow">PVSA Actions</button>
                </div>
            </div>
        </div>
    );
};

export default DashboardControls;
