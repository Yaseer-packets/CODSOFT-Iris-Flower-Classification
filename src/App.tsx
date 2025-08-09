import React, { useState } from 'react';
import { IrisData, Prediction, MLAlgorithm } from './types';
import { predictSpecies } from './utils/mockML';
import { InputForm } from './components/InputForm';
import { PredictionResult } from './components/PredictionResult';
import { DataVisualization } from './components/DataVisualization';
import { ModelEvaluation } from './components/ModelEvaluation';
import { BatchPrediction } from './components/BatchPrediction';
import { Flower, BarChart3, Brain, FileText, Home } from 'lucide-react';

function App() {
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('prediction');
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<MLAlgorithm>('RandomForest');

  const handlePrediction = async (data: IrisData) => {
    setIsLoading(true);
    // Simulate API call delay
    setTimeout(() => {
      const result = predictSpecies(data, selectedAlgorithm);
      setPrediction(result);
      setIsLoading(false);
    }, 1000);
  };

  const tabs = [
    { key: 'prediction', label: 'Prediction', icon: Home },
    { key: 'visualization', label: 'Data Visualization', icon: BarChart3 },
    { key: 'evaluation', label: 'Model Evaluation', icon: Brain },
    { key: 'batch', label: 'Batch Prediction', icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl shadow-lg">
                <Flower className="h-10 w-10 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Iris Classification
                </h1>
                <p className="text-gray-600 mt-1">Machine Learning Species Predictor</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-4">
              <label className="text-sm font-semibold text-gray-700">ML Algorithm:</label>
              <select
                value={selectedAlgorithm}
                onChange={(e) => setSelectedAlgorithm(e.target.value as MLAlgorithm)}
                className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none font-medium"
              >
                <option value="RandomForest">Random Forest</option>
                <option value="SVM">Support Vector Machine</option>
                <option value="LogisticRegression">Logistic Regression</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {tabs.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`flex items-center gap-2 px-4 py-4 text-sm font-semibold border-b-2 transition-all duration-300 whitespace-nowrap ${
                  activeTab === key
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-5 w-5" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'prediction' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <InputForm onPredict={handlePrediction} isLoading={isLoading} />
            <PredictionResult prediction={prediction} />
          </div>
        )}

        {activeTab === 'visualization' && <DataVisualization />}
        
        {activeTab === 'evaluation' && <ModelEvaluation />}
        
        {activeTab === 'batch' && <BatchPrediction />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p className="mb-2">
              Built with React, TypeScript, and Tailwind CSS
            </p>
            <p className="text-sm">
              Demonstrating end-to-end ML workflow with beautiful data visualization
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;