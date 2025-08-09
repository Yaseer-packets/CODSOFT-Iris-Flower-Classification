export interface IrisData {
  sepalLength: number;
  sepalWidth: number;
  petalLength: number;
  petalWidth: number;
  species?: 'Setosa' | 'Versicolor' | 'Virginica';
}

export interface Prediction {
  species: 'Setosa' | 'Versicolor' | 'Virginica';
  confidence: number;
  probabilities: {
    Setosa: number;
    Versicolor: number;
    Virginica: number;
  };
}

export interface ModelMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
}

export type MLAlgorithm = 'RandomForest' | 'SVM' | 'LogisticRegression';