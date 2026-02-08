import React from 'react';
import type { DashboardData, EventInfo, Volunteer } from '../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';

interface OverviewKPIsProps {
  data: DashboardData;
  onShowEvidence: (title: string, content: React.ReactNode) => void;
}

const KPICard: React.FC<{ title: string; value: string | number; trafficLight?: 'green' | 'yellow' | 'red', onClick?: () => void }> = ({ title, value, trafficLight, onClick }) => {
    const lightColor = {
        green: 'bg-green-500',
        yellow: 'bg-yellow-500',
        red: 'bg-red-500',
    }[trafficLight || ''];

    return (
        <Card className="text-center hover:shadow-xl transition-shadow cursor-pointer" onClick={onClick}>
            <CardHeader className="p-4">
                <CardTitle className="text-sm font-medium text-gray-600 h-10 flex items-center justify-center">{title}</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
                <p className="text-4xl font-bold text-gray-900">{value}</p>
                {trafficLight && <div className={`w-4 h-4 rounded-full mx-auto mt-2 ${lightColor}`}></div>}
            </CardContent>
        </Card>
    );
};

const VolunteerEvidenceList: React.FC<{volunteers: Volunteer[]}> = ({ volunteers }) => {
    if (volunteers.length === 0) {
        return <p className="text-sm text-gray-500">No volunteers match this status.</p>
    }
    return (
        <ul className="list-disc list-inside space-y-2 text-sm text-gray-700">
            {volunteers.map(v => (
                <li key={v.name}>
                    <span className="font-semibold">{v.name}</span> ({v.mandate}) at <span className="font-semibold">{v.partner}</span>
                </li>
            ))}
        </ul>
    );
};

const OverviewKPIs: React.FC<OverviewKPIsProps> = ({ data, onShowEvidence }) => {
    const { VOLUNTEERS, SECURITY, EVENTS, CAPACITY, FINANCE } = data;
    const activeMandates = VOLUNTEERS.filter(v => v.status === 'ACTIVE').length;
    const completedMandates = VOLUNTEERS.filter(v => v.status === 'COMPLETED').length;
    
    // Sum of GDI actions, digitalization efforts, and new policies as a measure of capacity building activity.
    const capacityActivities = (CAPACITY.gdiActions || 0) + (CAPACITY.mealDigitalization || 0) + (CAPACITY.environmentalPolicies || 0);
    
    const eventsHeld = Object.values(EVENTS).filter(event => (event as EventInfo).reach > 0).length;
    
    const securityRiskStatus = (SECURITY.riskWatch[0]?.level || 'Low').toLowerCase();
    const securityRisk = securityRiskStatus === 'medium' ? 'yellow' : securityRiskStatus === 'high' ? 'red' : 'green';

    // Determine financial pressure based on budget absorption.
    const budgetAbsorption = FINANCE.budgetVsActual.budget > 0 ? FINANCE.budgetVsActual.actual / FINANCE.budgetVsActual.budget : 0;
    let financePressure: 'green' | 'yellow' | 'red' = 'green';
    let financePressureText = 'Low';
    if (budgetAbsorption > 0.95) {
        financePressure = 'red';
        financePressureText = 'High';
    } else if (budgetAbsorption > 0.85) {
        financePressure = 'yellow';
        financePressureText = 'Medium';
    }

    const handleActiveMandatesClick = () => {
        const activeVolunteers = VOLUNTEERS.filter(v => v.status === 'ACTIVE');
        onShowEvidence("Active Mandates: Evidence", <VolunteerEvidenceList volunteers={activeVolunteers} />);
    };
    
    const handleCompletedMandatesClick = () => {
        const completedVolunteers = VOLUNTEERS.filter(v => v.status === 'COMPLETED');
        onShowEvidence("Completed Mandates: Evidence", <VolunteerEvidenceList volunteers={completedVolunteers} />);
    };

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <KPICard title="Active Mandates" value={activeMandates} onClick={handleActiveMandatesClick} />
            <KPICard title="Completed Mandates" value={completedMandates} onClick={handleCompletedMandatesClick} />
            <KPICard title="Capacity Activities" value={capacityActivities} />
            <KPICard title="Events Held" value={eventsHeld} />
            <KPICard title="Security Level" value={securityRiskStatus.charAt(0).toUpperCase() + securityRiskStatus.slice(1)} trafficLight={securityRisk} />
            <KPICard title="Finance Pressure" value={financePressureText} trafficLight={financePressure} />
        </div>
    );
};

export default OverviewKPIs;