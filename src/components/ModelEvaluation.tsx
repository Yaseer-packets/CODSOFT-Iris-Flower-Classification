import React, { useState } from 'react';
import { MLAlgorithm, ModelMetrics } from '../types';
import { getModelMetrics } from '../utils/mockML';
import { Brain, Award, Target, Zap } from 'lucide-react';

export const ModelEvaluation: React.FC = () => {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<MLAlgorithm>('RandomForest');
  const metrics = getModelMetrics(selectedAlgorithm);

  const algorithms: { key: MLAlgorithm; name: string; description: string }[] = [
    {
      key: 'RandomForest',
      name: 'Random Forest',
      description: 'Ensemble method using multiple decision trees'
    },
    {
      key: 'SVM',
      name: 'Support Vector Machine',
      description: 'Finds optimal boundary between classes'
    },
    {
      key: 'LogisticRegression',
      name: 'Logistic Regression',
      description: 'Linear model for classification problems'
    }
  ];

  const metricCards = [
    { key: 'accuracy', label: 'Accuracy', value: metrics.accuracy, icon: Target, color: 'emerald' },
    { key: 'precision', label: 'Precision', value: metrics.precision, icon: Award, color: 'blue' },
    { key: 'recall', label: 'Recall', value: metrics.recall, icon: Zap, color: 'violet' },
    { key: 'f1Score', label: 'F1 Score', value: metrics.f1Score, icon: Brain, color: 'pink' },
  ];

  const getColorClasses = (color: string) => ({
    emerald: 'from-emerald-500 to-teal-600',
    blue: 'from-blue-500 to-indigo-600',
    violet: 'from-violet-500 to-purple-600',
    pink: 'from-pink-500 to-rose-600',
  }[color]);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 border border-emerald-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg">
          <Brain className="h-6 w-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Model Evaluation</h2>
      </div>

      {/* Algorithm Selection */}
      <div className="mb-8">
        <label className="block text-sm font-semibold text-gray-700 mb-4">
          Select ML Algorithm
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {algorithms.map(({ key, name, description }) => (
            <button
              key={key}
              onClick={() => setSelectedAlgorithm(key)}
              className={`p-4 rounded-xl border-2 transition-all duration-300 text-left ${
                selectedAlgorithm === key
                  ? 'border-emerald-500 bg-emerald-50'
                  : 'border-gray-200 hover:border-emerald-300 hover:bg-emerald-25'
              }`}
            >
              <h4 className="font-semibold text-gray-800 mb-2">{name}</h4>
              <p className="text-sm text-gray-600">{description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {metricCards.map(({ key, label, value, icon: Icon, color }) => (
          <div key={key} className="text-center">
            <div className={`mx-auto w-16 h-16 bg-gradient-to-br ${getColorClasses(color)} rounded-2xl flex items-center justify-center mb-4`}>
              <Icon className="h-8 w-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-gray-800 mb-1">
              {(value * 100).toFixed(1)}%
            </div>
            <div className="text-sm font-semibold text-gray-600">
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* Performance Summary */}
      <div className="mt-8 p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-200">
        <h4 className="font-semibold text-emerald-800 mb-2">Performance Summary</h4>
        <p className="text-emerald-700">
          The <span className="font-semibold">{algorithms.find(a => a.key === selectedAlgorithm)?.name}</span> model 
          achieves <span className="font-semibold">{(metrics.accuracy * 100).toFixed(1)}% accuracy</span> on the Iris 
          dataset with excellent precision and recall scores across all three species.
        </p>
      </div>
    </div>
  );
};