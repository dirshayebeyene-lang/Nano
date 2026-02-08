
import React from 'react';
import type { SecurityData } from '../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';

const getRiskColor = (level: string) => {
    switch (level.toLowerCase()) {
        case 'high': return 'bg-red-500';
        case 'medium': return 'bg-yellow-500';
        case 'low': return 'bg-green-500';
        default: return 'bg-gray-500';
    }
}

const SecurityWidgets: React.FC<{ data: SecurityData }> = ({ data }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1">
            <CardHeader className="p-4">
                <CardTitle>Incidents</CardTitle>
            </CardHeader>
            <CardContent className="p-4 text-center">
                <p className="text-6xl font-bold">{data.incidents}</p>
                <p className="text-sm text-gray-500">incidents this quarter</p>
            </CardContent>
        </Card>
        <Card className="md:col-span-2">
            <CardHeader className="p-4">
                <CardTitle>RiskWatch Timeline</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
                 <ul className="space-y-2">
                    {data.riskWatch.length > 0 ? data.riskWatch.map((item, index) => (
                        <li key={index} className="flex items-center text-sm">
                            <span className={`w-2.5 h-2.5 rounded-full mr-3 flex-shrink-0 ${getRiskColor(item.level)}`}></span>
                            <span className="font-mono text-xs mr-3">{item.date}</span>
                            <span className="flex-1">{item.event}</span>
                        </li>
                    )) : <li className="text-sm text-gray-500">No events on RiskWatch.</li>}
                 </ul>
            </CardContent>
        </Card>
        <Card className="md:col-span-3">
            <CardHeader className="p-4">
                <CardTitle>Mitigation Actions</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
                <p className="text-sm text-gray-600">{data.mitigation}</p>
            </CardContent>
        </Card>
    </div>
  );
};
export default SecurityWidgets;
