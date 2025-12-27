import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Label } from 'recharts';

interface CreditScoreGaugeProps {
  score: number;
}

const getScoreColor = (score: number) => {
  if (score >= 750) return '#10B981'; // Green-500
  if (score >= 650) return '#F59E0B'; // Amber-500
  return '#EF4444'; // Red-500
};

const CreditScoreGauge: React.FC<CreditScoreGaugeProps> = ({ score }) => {
  const scoreData = [
    { name: 'Score', value: score - 300 },
    { name: 'Remaining', value: 900 - score },
  ];
  const color = getScoreColor(score);

  return (
    <div className="w-full h-[200px]">
      <ResponsiveContainer width="100%" height="100%" minHeight={200}>
        <PieChart>
          <Pie
            data={scoreData}
            cx="50%"
            cy="50%"
            startAngle={180}
            endAngle={0}
            innerRadius={60}
            outerRadius={80}
            paddingAngle={0}
            dataKey="value"
          >
            <Cell fill={color} />
            <Cell fill="#E5E7EB" />
            <Label
              value={score}
              position="center"
              fill={color}
              className="text-4xl font-bold"
              dy={-10}
            />
            <Label
              value="CIBIL Score"
              position="center"
              fill="#6B7280"
              className="text-sm"
              dy={15}
            />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CreditScoreGauge;