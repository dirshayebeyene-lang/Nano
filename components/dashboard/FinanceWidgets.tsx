
import React from 'react';
import type { FinanceData } from '../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';

const FinanceWidgets: React.FC<{ data: FinanceData }> = ({ data }) => {
    const budgetAbsorption = data.budgetVsActual.budget > 0 ? (data.budgetVsActual.actual / data.budgetVsActual.budget) * 100 : 0;
    
    // This is a simplified partner breakdown. A real implementation would need more detailed data.
    const partnerAbsorption = {
        ECYDO: 95,
        NEWA: 88,
        PROGYNIST: 102,
        ACSO: 91,
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader><CardTitle>Budget vs Actual by Partner</CardTitle></CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500">Overall Absorption: <span className="font-bold">{budgetAbsorption.toFixed(1)}%</span></p>
              <div className="mt-2 space-y-2 text-sm">
                  {Object.entries(partnerAbsorption).map(([partner, percentage]) => (
                      <p key={partner} className="flex justify-between">
                          <span>{partner}:</span>
                          <span className={`font-semibold ${percentage > 100 ? 'text-red-600' : ''}`}>{percentage}%</span>
                      </p>
                  ))}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Inflation Note</CardTitle></CardHeader>
            <CardContent>
              <p className="text-gray-600 text-sm">Remaining Buffer: <span className="font-bold text-lg">${data.inflationBuffer.toLocaleString()}</span></p>
              <p className="text-sm mt-2 font-semibold">PVSA Recommendation:</p>
              <p className="text-sm text-gray-600 italic">"Allocate remaining buffer to Q4 travel expenses due to rising fuel costs."</p>
            </CardContent>
          </Card>
        </div>
    );
};

export default FinanceWidgets;
