import React, { useState } from 'react';
import { IrisData, Prediction, MLAlgorithm } from '../types';
import { predictSpecies } from '../utils/mockML';
import { FileText, Upload, Download, Trash2 } from 'lucide-react';

export const BatchPrediction: React.FC = () => {
  const [batchData, setBatchData] = useState<IrisData[]>([]);
  const [predictions, setPredictions] = useState<(Prediction & IrisData)[]>([]);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<MLAlgorithm>('RandomForest');

  const addSample = () => {
    setBatchData([
      ...batchData,
      { sepalLength: 5.1, sepalWidth: 3.5, petalLength: 1.4, petalWidth: 0.2 }
    ]);
  };

  const removeSample = (index: number) => {
    setBatchData(batchData.filter((_, i) => i !== index));
  };

  const updateSample = (index: number, field: keyof IrisData, value: string) => {
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue >= 0 && numValue <= 10) {
      setBatchData(batchData.map((sample, i) => 
        i === index ? { ...sample, [field]: numValue } : sample
      ));
    }
  };

  const runBatchPrediction = () => {
    const results = batchData.map(sample => ({
      ...sample,
      ...predictSpecies(sample, selectedAlgorithm)
    }));
    setPredictions(results);
  };

  const exportResults = () => {
    const csv = [
      'Sepal Length,Sepal Width,Petal Length,Petal Width,Predicted Species,Confidence',
      ...predictions.map(p => 
        `${p.sepalLength},${p.sepalWidth},${p.petalLength},${p.petalWidth},${p.species},${(p.confidence * 100).toFixed(1)}%`
      )
    ].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'iris_predictions.csv';
    a.click();
  };

  const speciesColors = {
    Setosa: 'bg-purple-100 text-purple-800',
    Versicolor: 'bg-blue-100 text-blue-800',
    Virginica: 'bg-pink-100 text-pink-800',
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 border border-emerald-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg">
          <FileText className="h-6 w-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Batch Prediction</h2>
      </div>

      {/* Algorithm Selection */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          ML Algorithm
        </label>
        <select
          value={selectedAlgorithm}
          onChange={(e) => setSelectedAlgorithm(e.target.value as MLAlgorithm)}
          className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none"
        >
          <option value="RandomForest">Random Forest</option>
          <option value="SVM">Support Vector Machine</option>
          <option value="LogisticRegression">Logistic Regression</option>
        </select>
      </div>

      {/* Input Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Input Samples</h3>
          <button
            onClick={addSample}
            className="flex items-center gap-2 bg-emerald-500 text-white px-4 py-2 rounded-lg hover:bg-emerald-600 transition-colors"
          >
            <Upload className="h-4 w-4" />
            Add Sample
          </button>
        </div>

        {batchData.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Upload className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No samples added yet. Click "Add Sample" to begin.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {batchData.map((sample, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-5 gap-4 p-4 bg-gray-50 rounded-lg">
                <input
                  type="number"
                  step="0.1"
                  value={sample.sepalLength}
                  onChange={(e) => updateSample(index, 'sepalLength', e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Sepal Length"
                />
                <input
                  type="number"
                  step="0.1"
                  value={sample.sepalWidth}
                  onChange={(e) => updateSample(index, 'sepalWidth', e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Sepal Width"
                />
                <input
                  type="number"
                  step="0.1"
                  value={sample.petalLength}
                  onChange={(e) => updateSample(index, 'petalLength', e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Petal Length"
                />
                <input
                  type="number"
                  step="0.1"
                  value={sample.petalWidth}
                  onChange={(e) => updateSample(index, 'petalWidth', e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Petal Width"
                />
                <button
                  onClick={() => removeSample(index)}
                  className="flex items-center justify-center text-red-600 hover:bg-red-50 p-2 rounded-md transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}

            <button
              onClick={runBatchPrediction}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-3 px-6 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
            >
              Run Batch Prediction
            </button>
          </div>
        )}
      </div>

      {/* Results Section */}
      {predictions.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Prediction Results</h3>
            <button
              onClick={exportResults}
              className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
            >
              <Download className="h-4 w-4" />
              Export CSV
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300 rounded-lg">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Sepal L.</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Sepal W.</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Petal L.</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Petal W.</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Species</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Confidence</th>
                </tr>
              </thead>
              <tbody>
                {predictions.map((prediction, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-2">{prediction.sepalLength}</td>
                    <td className="border border-gray-300 px-4 py-2">{prediction.sepalWidth}</td>
                    <td className="border border-gray-300 px-4 py-2">{prediction.petalLength}</td>
                    <td className="border border-gray-300 px-4 py-2">{prediction.petalWidth}</td>
                    <td className="border border-gray-300 px-4 py-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${speciesColors[prediction.species]}`}>
                        {prediction.species}
                      </span>
                    </td>
                    <td className="border border-gray-300 px-4 py-2 font-medium">
                      {(prediction.confidence * 100).toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};