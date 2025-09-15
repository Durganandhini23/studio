'use server';
/**
 * @fileOverview This file defines a Genkit flow for detecting anomalous energy usage patterns and generating notifications.
 *
 * It includes:
 * - `detectEnergyAnomaly` function: Detects energy anomalies and generates notifications.
 * - `EnergyAnomalyInput`: Input type for the detectEnergyAnomaly function.
 * - `EnergyAnomalyOutput`: Output type for the detectEnergyAnomaly function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnergyAnomalyInputSchema = z.object({
  energyUsageData: z.string().describe('Historical energy usage data in JSON format.'),
  threshold: z.number().describe('Threshold for anomaly detection (e.g., 1.5 for 150% of average usage).'),
});
export type EnergyAnomalyInput = z.infer<typeof EnergyAnomalyInputSchema>;

const EnergyAnomalyOutputSchema = z.object({
  isAnomaly: z.boolean().describe('Whether an energy usage anomaly is detected.'),
  anomalyDescription: z.string().describe('Description of the anomaly, if any.'),
  notificationMessage: z.string().describe('Notification message for the anomaly, if any.'),
});
export type EnergyAnomalyOutput = z.infer<typeof EnergyAnomalyOutputSchema>;

export async function detectEnergyAnomaly(input: EnergyAnomalyInput): Promise<EnergyAnomalyOutput> {
  return detectEnergyAnomalyFlow(input);
}

const analyzeEnergyUsage = ai.defineTool({
  name: 'analyzeEnergyUsage',
  description: 'Analyzes energy usage data to detect anomalies based on a given threshold.',
  inputSchema: z.object({
    energyUsageData: z.string().describe('Historical energy usage data in JSON format.'),
    threshold: z.number().describe('Threshold for anomaly detection (e.g., 1.5 for 150% of average usage).'),
  }),
  outputSchema: z.object({
    isAnomaly: z.boolean().describe('Whether an energy usage anomaly is detected.'),
    anomalyDescription: z.string().describe('Description of the anomaly, if any.'),
  }),
}, async (input) => {
  try {
    const data = JSON.parse(input.energyUsageData);
    if (!Array.isArray(data) || data.length === 0) {
      return {isAnomaly: false, anomalyDescription: 'No energy usage data provided.'};
    }

    // Calculate average energy usage
    const totalUsage = data.reduce((sum, usage) => sum + usage, 0);
    const averageUsage = totalUsage / data.length;

    // Detect anomalies based on the threshold
    const recentUsage = data[data.length - 1];
    const isAnomaly = recentUsage > averageUsage * input.threshold;

    let anomalyDescription = isAnomaly
      ? `Energy usage is significantly higher than average (>${input.threshold * 100}%). Current usage: ${recentUsage}, Average usage: ${averageUsage}`
      : 'Energy usage is within normal range.';

    return {isAnomaly, anomalyDescription};
  } catch (error: any) {
    return {isAnomaly: false, anomalyDescription: `Error analyzing energy usage data: ${error.message}`};
  }
});

const generateNotification = ai.defineTool({
  name: 'generateNotification',
  description: 'Generates a notification message based on the anomaly description.',
  inputSchema: z.object({
    anomalyDescription: z.string().describe('Description of the energy usage anomaly.'),
  }),
  outputSchema: z.string().describe('Notification message for the anomaly.'),
}, async (input) => {
  return `Alert: ${input.anomalyDescription}. Please investigate.`;
});

const detectEnergyAnomalyPrompt = ai.definePrompt({
  name: 'detectEnergyAnomalyPrompt',
  tools: [analyzeEnergyUsage, generateNotification],
  input: {schema: EnergyAnomalyInputSchema},
  output: {schema: EnergyAnomalyOutputSchema},
  prompt: `You are an AI assistant that detects energy usage anomalies and generates notifications.

  Analyze the provided energy usage data and determine if there is an anomaly based on the given threshold.
  If an anomaly is detected, generate a notification message.

  Use the analyzeEnergyUsage tool to analyze the energy usage data.
  If analyzeEnergyUsage indicates an anomaly, use the generateNotification tool to create a notification message.

  energyUsageData: {{{energyUsageData}}}
  threshold: {{{threshold}}}

  Output in JSON format:
  {
    "isAnomaly": true/false,
    "anomalyDescription": "Description of the anomaly or a message indicating normal usage",
    "notificationMessage": "Notification message if an anomaly is detected, otherwise null"
  }`,
});

const detectEnergyAnomalyFlow = ai.defineFlow(
  {
    name: 'detectEnergyAnomalyFlow',
    inputSchema: EnergyAnomalyInputSchema,
    outputSchema: EnergyAnomalyOutputSchema,
  },
  async input => {
    const {output} = await detectEnergyAnomalyPrompt(input);
    return output!;
  }
);
