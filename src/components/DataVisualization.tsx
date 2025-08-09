import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { generateSampleData } from '../utils/mockML';
import { BarChart3, TrendingUp } from 'lucide-react';

export const DataVisualization: React.FC = () => {
  const sampleData = generateSampleData();
  
  const scatterData = sampleData.map(item => ({
    ...item,
    x: item.sepalLength,
    y: item.petalLength,
  }));

  const speciesData = [
    { name: 'Setosa', count: 50, color: '#8b5cf6' },
    { name: 'Versicolor', count: 50, color: '#3b82f6' },
    { name: 'Virginica', count: 50, color: '#ec4899' },
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-semibold text-gray-800">{data.species}</p>
          <p className="text-sm text-gray-600">Sepal Length: {data.sepalLength}cm</p>
          <p className="text-sm text-gray-600">Petal Length: {data.petalLength}cm</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8">
      {/* Scatter Plot */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-emerald-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg">
            <TrendingUp className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-800">Feature Correlation</h3>
        </div>
        
        <ResponsiveContainer width="100%" height={400}>
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              type="number" 
              dataKey="x" 
              name="Sepal Length" 
              unit="cm"
              stroke="#6b7280"
            />
            <YAxis 
              type="number" 
              dataKey="y" 
              name="Petal Length" 
              unit="cm"
              stroke="#6b7280"
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            
            <Scatter 
              name="Setosa" 
              data={scatterData.filter(d => d.species === 'Setosa')} 
              fill="#8b5cf6"
            />
            <Scatter 
              name="Versicolor" 
              data={scatterData.filter(d => d.species === 'Versicolor')} 
              fill="#3b82f6"
            />
            <Scatter 
              name="Virginica" 
              data={scatterData.filter(d => d.species === 'Virginica')} 
              fill="#ec4899"
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      {/* Species Distribution */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-emerald-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-gradient-to-br from-violet-500 to-purple-600 rounded-lg">
            <BarChart3 className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-800">Species Distribution</h3>
        </div>
        
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={speciesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="name" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip 
              formatter={(value, name) => [`${value} samples`, 'Count']}
              labelStyle={{ color: '#374151' }}
            />
            <Bar 
              dataKey="count" 
              radius={[8, 8, 0, 0]}
              fill="url(#colorGradient)"
            />
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.9}/>
                <stop offset="95%" stopColor="#059669" stopOpacity={0.9}/>
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};