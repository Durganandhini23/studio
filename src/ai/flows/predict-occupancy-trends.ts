// predict-occupancy-trends.ts
'use server';

/**
 * @fileOverview Predicts occupancy trends based on historical data.
 *
 * - predictOccupancyTrends - A function that predicts occupancy trends.
 * - PredictOccupancyTrendsInput - The input type for the predictOccupancyTrends function.
 * - PredictOccupancyTrendsOutput - The return type for the predictOccupancyTrends function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictOccupancyTrendsInputSchema = z.object({
  historicalData: z
    .string()
    .describe(
      'Historical occupancy data in JSON format. Dates and occupancy counts must be included.'
    ),
  predictionDays: z
    .number()
    .describe('Number of days into the future to predict occupancy trends for.'),
});
export type PredictOccupancyTrendsInput = z.infer<typeof PredictOccupancyTrendsInputSchema>;

const PredictOccupancyTrendsOutputSchema = z.object({
  predictionGraphData: z
    .string()
    .describe(
      'JSON data representing the predicted occupancy trend graph, to include data points and labels for time series visualization.'
    ),
  analysisSummary: z
    .string()
    .describe('A summary of the occupancy trend analysis, highlighting key patterns and potential implications.'),
});
export type PredictOccupancyTrendsOutput = z.infer<typeof PredictOccupancyTrendsOutputSchema>;

export async function predictOccupancyTrends(input: PredictOccupancyTrendsInput): Promise<PredictOccupancyTrendsOutput> {
  return predictOccupancyTrendsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictOccupancyTrendsPrompt',
  input: {schema: PredictOccupancyTrendsInputSchema},
  output: {schema: PredictOccupancyTrendsOutputSchema},
  prompt: `You are an expert facility manager specializing in analyzing occupancy data and predicting future trends.

You will use the provided historical occupancy data to predict occupancy trends for the next {{{predictionDays}}} days.

You will provide the predicted occupancy trend as JSON data suitable for generating a graph, including data points and labels for time series visualization.  The JSON should have the format: {data: number[], labels: string[]}.

You will also provide a summary of the occupancy trend analysis, highlighting key patterns and potential implications for resource allocation and energy consumption.

Historical Data: {{{historicalData}}}

Prediction Horizon: {{{predictionDays}}} days

Ensure that the predictionGraphData field contains valid JSON.
`,
});

const predictOccupancyTrendsFlow = ai.defineFlow(
  {
    name: 'predictOccupancyTrendsFlow',
    inputSchema: PredictOccupancyTrendsInputSchema,
    outputSchema: PredictOccupancyTrendsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
