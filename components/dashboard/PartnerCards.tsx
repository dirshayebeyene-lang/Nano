
import React from 'react';
import type { PartnersData, PartnerName, PartnerDetails } from '../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';

const PartnerEvidence: React.FC<{data: PartnerDetails}> = ({data}) => (
    <div className="space-y-2 text-sm">
        <p><strong>Finance Absorption:</strong> {(data.financeAbsorption * 100).toFixed(0)}%</p>
        <p><strong>Policies Adopted:</strong> {data.policiesAdopted}</p>
        <p><strong>Trainings Delivered:</strong> {data.trainingsDelivered}</p>
        <p><strong>Success Story:</strong> {data.stories || 'N/A'}</p>
         <div><strong>Risks:</strong> 
            {data.risks.length > 0 ? (
                <ul className="list-disc list-inside pl-4">
                    {data.risks.map((risk, i) => <li key={i}>{risk}</li>)}
                </ul>
            ) : " None reported."}
        </div>
    </div>
);


const PartnerCard: React.FC<{ name: PartnerName, data: PartnerDetails, id: string, onShowEvidence: (title: string, content: React.ReactNode) => void;}> = ({ name, data, id, onShowEvidence }) => {
    const totalMandates = data.mandates.completed + data.mandates.ongoing + data.mandates.planned;
    const completedPct = totalMandates > 0 ? (data.mandates.completed / totalMandates) * 100 : 0;
    const ongoingPct = totalMandates > 0 ? (data.mandates.ongoing / totalMandates) * 100 : 0;
    const plannedPct = totalMandates > 0 ? (data.mandates.planned / totalMandates) * 100 : 0;

    const handleEvidenceClick = () => {
        onShowEvidence(`${name} - Evidence`, <PartnerEvidence data={data} />);
    };

    return (
        <Card id={id} className="hover:shadow-xl transition-shadow flex flex-col scroll-mt-24">
            <CardHeader>
                <CardTitle>{name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 flex-grow">
                <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">Mandate Status</p>
                    <div className="flex w-full h-2 rounded-full overflow-hidden bg-gray-200">
                        <div className="bg-green-500" style={{ width: `${completedPct}%` }} title={`Completed: ${data.mandates.completed}`}></div>
                        <div className="bg-blue-500" style={{ width: `${ongoingPct}%` }} title={`Ongoing: ${data.mandates.ongoing}`}></div>
                        <div className="bg-yellow-400" style={{ width: `${plannedPct}%` }} title={`Planned: ${data.mandates.planned}`}></div>
                    </div>
                    <div className="mt-2 text-xs grid grid-cols-3 gap-1 text-center">
                        <div className="text-gray-600">
                            <span className="font-bold text-green-600 block">{data.mandates.completed}</span>
                            <span>Completed</span>
                        </div>
                        <div className="text-gray-600">
                            <span className="font-bold text-blue-600 block">{data.mandates.ongoing}</span>
                            <span>Ongoing</span>
                        </div>
                        <div className="text-gray-600">
                            <span className="font-bold text-yellow-500 block">{data.mandates.planned}</span>
                            <span>Planned</span>
                        </div>
                    </div>
                </div>
                <div>
                    <p className="text-sm font-medium text-gray-600">Top 3 Results</p>
                    <ul className="list-disc list-inside text-sm text-gray-700 pl-2">
                        <li>{data.stories || 'Awaiting data...'}</li>
                    </ul>
                </div>
                <div>
                    <p className="text-sm font-medium text-yellow-600">Risks</p>
                    <ul className="list-disc list-inside text-sm text-yellow-800 pl-2">
                        {data.risks.length > 0 ? data.risks.map((risk, i) => <li key={i}>{risk}</li>) : <li>No major risks reported.</li>}
                    </ul>
                </div>
                 <div className="flex items-center space-x-4">
                    <button onClick={handleEvidenceClick} className="text-teal-600 hover:text-teal-800 text-xs font-semibold">Evidence Link &raquo;</button>
                    {data.reportUrl && (
                        <a 
                            href={data.reportUrl} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-blue-600 hover:text-blue-800 text-xs font-semibold"
                        >
                            Download Report &raquo;
                        </a>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}

interface PartnerCardsProps {
    partners: PartnersData;
    onShowEvidence: (title: string, content: React.ReactNode) => void;
}

const PartnerCards: React.FC<PartnerCardsProps> = ({ partners, onShowEvidence }) => {
    const partnerNames = Object.keys(partners) as PartnerName[];

    if (partnerNames.length === 0) {
        return (
            <div className="text-center py-10 px-4 bg-white rounded-lg shadow">
                <h3 className="text-lg font-medium text-gray-700">No Partners Match Filters</h3>
                <p className="text-sm text-gray-500 mt-1">Try adjusting your filter settings to find partners.</p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {partnerNames.map((name) => (
                <PartnerCard key={name} name={name} data={partners[name]} id={`partner-${name}`} onShowEvidence={onShowEvidence} />
            ))}
        </div>
    );
};

export default PartnerCards;
