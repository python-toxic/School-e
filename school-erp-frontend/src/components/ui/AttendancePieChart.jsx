import { Card, CardContent, CardHeader, CardTitle } from './card.jsx';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

export function AttendancePieChart({ data = [] }) {
  // If no data or empty, use fallback or return message
  const pieData = data.length > 0 ? data : [
    { name: 'No Data', value: 1, color: '#E5E7EB' }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Today's Attendance</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
          </PieChart>
        </ResponsiveContainer>
        <div className="mt-4 flex flex-wrap justify-center gap-4 text-center">
          {pieData.map((entry, index) => (
            <div key={index}>
              <p className="text-2xl font-semibold" style={{ color: entry.color }}>
                {entry.name === 'No Data' ? '0' : entry.value}
              </p>
              <p className="text-xs text-gray-500">{entry.name}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
