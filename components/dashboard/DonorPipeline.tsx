
import React from 'react';
import type { DonorData } from '../../types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';

const DonorCard: React.FC<{ title: string; description: string; status: string }> = ({ title, description, status }) => (
    <Card>
        <CardHeader>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-sm">Status:</p>
            <p className="font-semibold text-teal-700">{status}</p>
        </CardContent>
    </Card>
);


const DonorPipeline: React.FC<{ data: DonorData }> = ({ data }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DonorCard 
            title="IVCO 2027"
            description="Next phase funding proposal"
            status={data.ivco}
        />
        <DonorCard 
            title="GAC Concept Note"
            description="Thematic fund for gender innovation"
            status={data.gac}
        />
        <DonorCard 
            title="Multi-donor DB"
            description="Exploring EU and other bilateral donors"
            status={data.multiDonor}
        />
    </div>
  );
};

export default DonorPipeline;
