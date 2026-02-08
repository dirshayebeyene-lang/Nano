
import React from 'react';
import type { CapacityData } from '../../types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { ProgressBar } from '../ui/ProgressBar';

// Mock targets for visualization purposes. In a real scenario, these might come from a config or the data itself.
const TARGETS = {
    odaBaseline: 100,
    gdiActions: 20,
    mealDigitalization: 10,
    environmentalPolicies: 4,
};

const StatCard: React.FC<{ title: string; value: number; target: number; description: string }> = ({ title, value, target, description }) => {
    const progress = target > 0 ? (value / target) * 100 : 0;
    return (
        <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-600">{title}</h4>
            <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
            <ProgressBar value={progress} className="mt-2" />
            <p className="text-xs text-gray-500 mt-1">{description}</p>
        </div>
    );
};


const CapacityModule: React.FC<{ data: CapacityData }> = ({ data }) => {
  return (
    <Card>
        <CardHeader>
            <CardTitle>Capacity Building Progress</CardTitle>
            <CardDescription>Tracking partner progress from baseline assessments.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard 
                    title="ODA Baseline Score"
                    value={data.odaBaseline}
                    target={TARGETS.odaBaseline}
                    description={`Target: ${TARGETS.odaBaseline}`}
                />
                <StatCard 
                    title="GDI Actions Completed"
                    value={data.gdiActions}
                    target={TARGETS.gdiActions}
                    description={`Target: ${TARGETS.gdiActions} actions`}
                />
                <StatCard 
                    title="M&E Digitalization"
                    value={data.mealDigitalization}
                    target={TARGETS.mealDigitalization}
                    description={`Target: ${TARGETS.mealDigitalization} tools adopted`}
                />
                <StatCard 
                    title="Environmental Policies"
                    value={data.environmentalPolicies}
                    target={TARGETS.environmentalPolicies}
                    description={`Target: ${TARGETS.environmentalPolicies} policies`}
                />
            </div>
        </CardContent>
    </Card>
  );
};
export default CapacityModule;
