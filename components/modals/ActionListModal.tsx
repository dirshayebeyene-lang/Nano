
import React from 'react';
import type { QACheck } from '../../types';

interface ActionListModalProps {
  onClose: () => void;
  rules: string[];
  checks: QACheck[];
  actions: string[];
}

const ActionListModal: React.FC<ActionListModalProps> = ({ onClose, rules, checks, actions }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <div className="p-4 border-b flex justify-between items-center">
                    <h2 className="text-xl font-bold text-gray-800">Processing Results</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>

                <div className="p-6 space-y-6 overflow-y-auto">
                    {actions.length > 0 && (
                        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                            <h3 className="text-lg font-semibold text-yellow-800">PVSA Action List</h3>
                            <p className="text-sm text-yellow-700 mb-2">The following items were ambiguous or missing and require your confirmation:</p>
                            <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                                {actions.map((action, index) => <li key={index}>{action}</li>)}
                            </ul>
                        </div>
                    )}

                    {rules.length > 0 && (
                        <div>
                            <h3 className="text-lg font-semibold text-gray-700">Rules Registry</h3>
                            <p className="text-sm text-gray-500 mb-2">The following rules were extracted from the audio.</p>
                            <ul className="list-decimal list-inside space-y-1 text-sm text-gray-700 bg-gray-50 p-3 rounded-md">
                                {rules.map((rule, index) => <li key={index}>{rule}</li>)}
                            </ul>
                        </div>
                    )}
                    
                    {checks.length > 0 && (
                        <div>
                            <h3 className="text-lg font-semibold text-gray-700">QA Checks</h3>
                            <p className="text-sm text-gray-500 mb-2">The following quality assurance checks were generated.</p>
                            <div className="space-y-2">
                                {checks.map((item, index) => (
                                    <div key={index} className="bg-gray-50 p-3 rounded-md">
                                        <p className="font-semibold text-sm text-gray-800">Check: <span className="font-normal">{item.check}</span></p>
                                        <p className="font-semibold text-sm text-gray-800">Logic: <span className="font-normal">{item.logic}</span></p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {actions.length === 0 && rules.length === 0 && checks.length === 0 && (
                        <p className="text-sm text-gray-500 italic text-center py-8">
                            No actions, rules, or checks were generated from the latest file processing.
                        </p>
                    )}
                </div>

                <div className="p-4 bg-gray-50 border-t text-right">
                    <button onClick={onClose} className="bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 px-4 rounded-lg shadow">
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ActionListModal;
