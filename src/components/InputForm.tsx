import React, { useState } from 'react';
import { IrisData } from '../types';
import { Flower2 } from 'lucide-react';

interface InputFormProps {
  onPredict: (data: IrisData) => void;
  isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ onPredict, isLoading }) => {
  const [formData, setFormData] = useState<IrisData>({
    sepalLength: 5.1,
    sepalWidth: 3.5,
    petalLength: 1.4,
    petalWidth: 0.2,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPredict(formData);
  };

  const handleInputChange = (field: keyof IrisData, value: string) => {
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue >= 0 && numValue <= 10) {
      setFormData(prev => ({ ...prev, [field]: numValue }));
    }
  };

  const inputFields = [
    { key: 'sepalLength' as keyof IrisData, label: 'Sepal Length (cm)', min: 4.0, max: 8.0 },
    { key: 'sepalWidth' as keyof IrisData, label: 'Sepal Width (cm)', min: 2.0, max: 4.5 },
    { key: 'petalLength' as keyof IrisData, label: 'Petal Length (cm)', min: 1.0, max: 7.0 },
    { key: 'petalWidth' as keyof IrisData, label: 'Petal Width (cm)', min: 0.1, max: 2.5 },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 border border-emerald-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg">
          <Flower2 className="h-6 w-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Flower Measurements</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {inputFields.map(({ key, label, min, max }) => (
            <div key={key} className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                {label}
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.1"
                  min={min}
                  max={max}
                  value={formData[key]}
                  onChange={(e) => handleInputChange(key, e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-all duration-300 text-lg font-medium"
                  placeholder={`${min} - ${max}`}
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                  <span className="text-gray-400 text-sm font-medium">cm</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-4 px-6 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isLoading ? 'Predicting...' : 'Predict Species'}
        </button>
      </form>
    </div>
  );
};