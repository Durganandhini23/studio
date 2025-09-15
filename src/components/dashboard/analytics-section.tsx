'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { BarChart, Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { runOccupancyPrediction } from '@/lib/actions';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type PredictionData = {
  data: number[];
  labels: string[];
};

const samplePrediction: PredictionData = {
  data: [15, 17, 20, 18, 22, 25, 14],
  labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
};

export default function AnalyticsSection() {
  const [predictionDays, setPredictionDays] = useState(7);
  const [isLoading, setIsLoading] = useState(false);
  const [predictionData, setPredictionData] = useState<PredictionData | null>(samplePrediction);
  const [analysisSummary, setAnalysisSummary] = useState(
    'This is a sample analysis. Generate a new prediction for a full report.'
  );
  const { toast } = useToast();

  const handlePrediction = async () => {
    if (predictionDays <= 0) {
      toast({
        variant: 'destructive',
        title: 'Invalid Input',
        description: 'Prediction days must be greater than 0.',
      });
      return;
    }
    setIsLoading(true);
    setPredictionData(null);
    setAnalysisSummary('');
    const result = await runOccupancyPrediction(predictionDays);

    try {
      const parsedData = JSON.parse(result.predictionGraphData);
      setPredictionData(parsedData);
      setAnalysisSummary(result.analysisSummary);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Prediction Failed',
        description: 'Could not parse the data from the prediction model.',
      });
    }

    setIsLoading(false);
  };
  
  const chartData = predictionData?.labels.map((label, index) => ({
    label,
    occupancy: predictionData.data[index],
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Occupancy Prediction</CardTitle>
        <CardDescription>Generate future occupancy trends using AI.</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex h-[170px] items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : chartData && chartData.length > 0 ? (
          <>
            <ResponsiveContainer width="100%" height={170}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="label" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    borderColor: 'hsl(var(--border))',
                    borderRadius: 'var(--radius)',
                  }}
                />
                <Line type="monotone" dataKey="occupancy" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
            <p className="mt-4 text-xs text-muted-foreground">{analysisSummary}</p>
          </>
        ) : (
            <div className="flex h-[170px] flex-col items-center justify-center rounded-lg border-2 border-dashed bg-muted/50 text-center">
                <BarChart className="h-8 w-8 text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">Your prediction graph will appear here.</p>
            </div>
        )}
      </CardContent>
      <CardFooter className="flex-col items-start gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-1 gap-2 items-center">
          <Label htmlFor="days" className="text-xs whitespace-nowrap">Predict next</Label>
          <Input
            id="days"
            type="number"
            value={predictionDays}
            onChange={(e) => setPredictionDays(parseInt(e.target.value))}
            className="h-9 w-20"
            min="1"
          />
           <span className="text-xs">days</span>
        </div>
        <Button onClick={handlePrediction} disabled={isLoading} size="sm" className="w-full sm:w-auto">
          <Wand2 className="mr-2 h-4 w-4" />
          Generate
        </Button>
      </CardFooter>
    </Card>
  );
}
