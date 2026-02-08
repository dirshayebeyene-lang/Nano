
import React from 'react';
import type { Volunteer } from '../../types';
import { Card, CardContent } from '../ui/Card';

interface VolunteerTrackerProps {
  volunteers: Volunteer[];
  onShowEvidence: (title: string, content: React.ReactNode) => void;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'ACTIVE': return 'bg-green-100 text-green-800';
    case 'PLANNED': return 'bg-blue-100 text-blue-800';
    case 'COMPLETED': return 'bg-gray-100 text-gray-800';
    default: return 'bg-yellow-100 text-yellow-800';
  }
};

const VolunteerEvidence: React.FC<{volunteer: Volunteer}> = ({volunteer}) => (
    <div className="space-y-2 text-sm text-gray-700">
        <p><strong>Name:</strong> {volunteer.name}</p>
        <p><strong>Mandate:</strong> {volunteer.mandate}</p>
        <p><strong>Partner:</strong> {volunteer.partner}</p>
        <p><strong>Period:</strong> {volunteer.period}</p>
        <p><strong>Status:</strong> {volunteer.status}</p>
        <p><strong>Type:</strong> {volunteer.type}</p>
        <p><strong>Days in Country:</strong> {volunteer.daysInCountry}</p>
        <div className="pt-2 border-t mt-2">
            <h4 className="font-semibold">Key Outputs:</h4>
            <ul className="list-disc list-inside pl-4">
                <li>Tools Developed: {volunteer.tools}</li>
                <li>Dashboards Created: {volunteer.dashboards}</li>
                <li>ToRs Finalized: {volunteer.tors}</li>
                <li>Total Outputs: {volunteer.outputs}</li>
            </ul>
        </div>
    </div>
);


const VolunteerTracker: React.FC<VolunteerTrackerProps> = ({ volunteers, onShowEvidence }) => {
  
  const handleRowClick = (volunteer: Volunteer) => {
    onShowEvidence(`Volunteer Evidence: ${volunteer.name}`, <VolunteerEvidence volunteer={volunteer} />)
  };

  return (
    <Card>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Partner</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dates</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Outputs</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {volunteers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500">No volunteer data available.</td>
                </tr>
              ) : (
                volunteers.map((v) => (
                  <tr key={v.name} className="hover:bg-gray-50 cursor-pointer" onClick={() => handleRowClick(v)}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{v.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{v.partner}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{v.mandate}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{v.period}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{v.outputs}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(v.status)}`}>
                        {v.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default VolunteerTracker;
