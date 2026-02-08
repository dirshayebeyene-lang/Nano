
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { PMFIndicator } from '../../types';

interface MealModuleProps {
    pmfData: PMFIndicator[];
}

const MealModule: React.FC<MealModuleProps> = ({ pmfData }) => {
  return (
    <Card>
        <CardHeader>
            <CardTitle>MEAL Dashboard</CardTitle>
            <CardDescription>Performance Measurement Framework (PMF) Indicators</CardDescription>
        </CardHeader>
        <CardContent>
            {pmfData && pmfData.length > 0 ? (
                 <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Indicator</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Level</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Value</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Source</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {pmfData.map((indicator, index) => (
                                <tr key={index}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{indicator.indicator}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{indicator.level}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{indicator.value}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{indicator.source}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="text-center py-10">
                    <h3 className="text-lg font-medium text-gray-700">No PMF Data Available</h3>
                    <p className="text-sm text-gray-500 mt-1">Upload relevant reports to populate the MEAL dashboard.</p>
                </div>
            )}
        </CardContent>
    </Card>
  );
};

export default MealModule;
