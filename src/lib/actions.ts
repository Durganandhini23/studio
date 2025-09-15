'use server';

import { detectEnergyAnomaly } from '@/ai/flows/energy-usage-anomaly-detection';
import { predictOccupancyTrends } from '@/ai/flows/predict-occupancy-trends';
import { historicalOccupancyData } from '@/lib/data';

// Mock high-usage data for anomaly detection demo
const anomalyData = JSON.stringify([
  2.3, 2.1, 2.0, 1.9, 1.8, 2.2, 3.5, 5.1, 6.8, 7.2, 7.5, 7.3, 6.9, 7.0, 7.1, 6.8, 6.5, 6.9, 6.2, 5.4, 4.3, 3.8, 12.5, // Anomaly
]);

export async function runAnomalyDetection() {
  try {
    const result = await detectEnergyAnomaly({
      energyUsageData: anomalyData,
      threshold: 1.5,
    });
    return result;
  } catch (error) {
    console.error('Error in runAnomalyDetection:', error);
    return {
      isAnomaly: false,
      anomalyDescription: 'Error running anomaly detection.',
      notificationMessage: 'Could not process energy data.',
    };
  }
}

export async function runOccupancyPrediction(predictionDays: number) {
  try {
    const result = await predictOccupancyTrends({
      historicalData: historicalOccupancyData,
      predictionDays: predictionDays,
    });
    return result;
  } catch (error) {
    console.error('Error in runOccupancyPrediction:', error);
    return {
      predictionGraphData: '{"data":[], "labels":[]}',
      analysisSummary: 'Error generating prediction. Could not process historical data.',
    };
  }
}
