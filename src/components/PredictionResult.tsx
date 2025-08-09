import React from 'react';
import { Prediction } from '../types';
import { CheckCircle, Zap, Flower2 } from 'lucide-react';

interface PredictionResultProps {
  prediction: Prediction | null;
}

export const PredictionResult: React.FC<PredictionResultProps> = ({ prediction }) => {
  if (!prediction) {
    return (
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl shadow-lg p-8 border border-gray-200">
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <Flower2 className="h-8 w-8 text-gray-400" />
          </div>
          <p className="text-gray-500 text-lg">Enter measurements to see prediction</p>
        </div>
      </div>
    );
  }

  const speciesColors = {
    Setosa: 'from-purple-500 to-violet-600',
    Versicolor: 'from-blue-500 to-indigo-600',
    Virginica: 'from-pink-500 to-rose-600',
  };

  const speciesInfo = {
    Setosa: { emoji: '🌸', description: 'Small, delicate petals with vibrant colors' },
    Versicolor: { emoji: '🌺', description: 'Medium-sized with distinctive color patterns' },
    Virginica: { emoji: '🌻', description: 'Large, robust flowers with prominent features' },
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 border border-emerald-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg">
          <CheckCircle className="h-6 w-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Prediction Result</h2>
      </div>

      <div className="text-center mb-8">
        <div className="text-6xl mb-4">{speciesInfo[prediction.species].emoji}</div>
        <h3 className={`text-4xl font-bold bg-gradient-to-r ${speciesColors[prediction.species]} bg-clip-text text-transparent mb-2`}>
          {prediction.species}
        </h3>
        <p className="text-gray-600 text-lg mb-4">{speciesInfo[prediction.species].description}</p>
        
        <div className="flex items-center justify-center gap-2 text-emerald-600 bg-emerald-50 rounded-full px-4 py-2 inline-flex">
          <Zap className="h-5 w-5" />
          <span className="font-semibold">{(prediction.confidence * 100).toFixed(1)}% confidence</span>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="font-semibold text-gray-800 mb-4">Probability Distribution</h4>
        {Object.entries(prediction.probabilities).map(([species, prob]) => (
          <div key={species} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-medium text-gray-700">{species}</span>
              <span className="font-semibold text-gray-800">{(prob * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className={`h-3 rounded-full bg-gradient-to-r ${speciesColors[species as keyof typeof speciesColors]} transition-all duration-500 ease-out`}
                style={{ width: `${prob * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};