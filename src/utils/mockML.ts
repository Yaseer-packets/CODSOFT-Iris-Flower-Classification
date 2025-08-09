import { IrisData, Prediction, ModelMetrics, MLAlgorithm } from '../types';

// Mock ML logic based on known Iris dataset characteristics
export const predictSpecies = (data: IrisData, algorithm: MLAlgorithm): Prediction => {
  const { sepalLength, sepalWidth, petalLength, petalWidth } = data;
  
  let species: 'Setosa' | 'Versicolor' | 'Virginica';
  let probabilities = { Setosa: 0, Versicolor: 0, Virginica: 0 };
  
  // Simple rule-based logic mimicking trained model behavior
  if (petalLength < 2.5) {
    species = 'Setosa';
    probabilities.Setosa = 0.85 + Math.random() * 0.14;
    probabilities.Versicolor = Math.random() * 0.08;
    probabilities.Virginica = Math.random() * 0.07;
  } else if (petalLength < 5.0 && petalWidth < 1.7) {
    species = 'Versicolor';
    probabilities.Versicolor = 0.75 + Math.random() * 0.2;
    probabilities.Setosa = Math.random() * 0.1;
    probabilities.Virginica = Math.random() * 0.15;
  } else {
    species = 'Virginica';
    probabilities.Virginica = 0.8 + Math.random() * 0.15;
    probabilities.Setosa = Math.random() * 0.05;
    probabilities.Versicolor = Math.random() * 0.15;
  }
  
  // Normalize probabilities
  const total = probabilities.Setosa + probabilities.Versicolor + probabilities.Virginica;
  probabilities.Setosa /= total;
  probabilities.Versicolor /= total;
  probabilities.Virginica /= total;
  
  const confidence = probabilities[species];
  
  return { species, confidence, probabilities };
};

export const getModelMetrics = (algorithm: MLAlgorithm): ModelMetrics => {
  const baseMetrics = {
    RandomForest: { accuracy: 0.96, precision: 0.97, recall: 0.96, f1Score: 0.96 },
    SVM: { accuracy: 0.94, precision: 0.95, recall: 0.94, f1Score: 0.94 },
    LogisticRegression: { accuracy: 0.92, precision: 0.93, recall: 0.92, f1Score: 0.92 }
  };
  
  return baseMetrics[algorithm];
};

export const generateSampleData = (): IrisData[] => {
  const samples: IrisData[] = [
    // Setosa samples
    { sepalLength: 5.1, sepalWidth: 3.5, petalLength: 1.4, petalWidth: 0.2, species: 'Setosa' },
    { sepalLength: 4.9, sepalWidth: 3.0, petalLength: 1.4, petalWidth: 0.2, species: 'Setosa' },
    { sepalLength: 4.7, sepalWidth: 3.2, petalLength: 1.3, petalWidth: 0.2, species: 'Setosa' },
    // Versicolor samples
    { sepalLength: 7.0, sepalWidth: 3.2, petalLength: 4.7, petalWidth: 1.4, species: 'Versicolor' },
    { sepalLength: 6.4, sepalWidth: 3.2, petalLength: 4.5, petalWidth: 1.5, species: 'Versicolor' },
    { sepalLength: 6.9, sepalWidth: 3.1, petalLength: 4.9, petalWidth: 1.5, species: 'Versicolor' },
    // Virginica samples
    { sepalLength: 6.3, sepalWidth: 3.3, petalLength: 6.0, petalWidth: 2.5, species: 'Virginica' },
    { sepalLength: 5.8, sepalWidth: 2.7, petalLength: 5.1, petalWidth: 1.9, species: 'Virginica' },
    { sepalLength: 7.1, sepalWidth: 3.0, petalLength: 5.9, petalWidth: 2.1, species: 'Virginica' },
  ];
  
  return samples;
};