
import React from 'react';
import type { EventsData, EventInfo } from '../../types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';

const EventTile: React.FC<{ title: string; reach: number; outcomes: string; onShowEvidence: () => void; }> = ({ title, reach, outcomes, onShowEvidence }) => (
    <Card>
        <CardHeader className="p-4">
            <CardTitle>{title}</CardTitle>
            <CardDescription>Reach: {reach.toLocaleString()}</CardDescription>
        </CardHeader>
        <CardContent className="p-4">
            <p className="font-semibold text-sm">Outcomes:</p>
            <p className="text-gray-600 text-sm mb-2">{outcomes}</p>
            <button onClick={onShowEvidence} className="text-teal-600 hover:text-teal-800 text-xs font-semibold">Evidence Link &raquo;</button>
        </CardContent>
    </Card>
);

const EventEvidence: React.FC<{event: EventInfo}> = ({event}) => (
    <div className="space-y-2 text-sm">
        <p><strong>Event Name:</strong> {event.name}</p>
        <p><strong>Participant Reach:</strong> {event.reach.toLocaleString()}</p>
        <p><strong>Key Outcomes:</strong></p>
        <p className="pl-4 italic text-gray-600">{event.outcomes}</p>
    </div>
)

interface EventsImpactProps {
    data: EventsData;
    onShowEvidence: (title: string, content: React.ReactNode) => void;
}

const EventsImpact: React.FC<EventsImpactProps> = ({ data, onShowEvidence }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <EventTile 
            title={data.idg.name} 
            reach={data.idg.reach} 
            outcomes={data.idg.outcomes} 
            onShowEvidence={() => onShowEvidence(`${data.idg.name} - Evidence`, <EventEvidence event={data.idg} />)} 
        />
        <EventTile 
            title={data['16days'].name} 
            reach={data['16days'].reach} 
            outcomes={data['16days'].outcomes} 
            onShowEvidence={() => onShowEvidence(`${data['16days'].name} - Evidence`, <EventEvidence event={data['16days']} />)} 
        />
        <EventTile 
            title={data.pilotJimma.name} 
            reach={data.pilotJimma.reach} 
            outcomes={data.pilotJimma.outcomes}
            onShowEvidence={() => onShowEvidence(`${data.pilotJimma.name} - Evidence`, <EventEvidence event={data.pilotJimma} />)} 
        />
    </div>
  );
};

export default EventsImpact;
