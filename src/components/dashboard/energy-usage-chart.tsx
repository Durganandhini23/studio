'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { generateEnergyUsageData } from '@/lib/data';
import { useMemo } from 'react';

type EnergyUsageChartProps = {
  deviceTypes: string[];
};

export default function EnergyUsageChart({ deviceTypes }: EnergyUsageChartProps) {
  const energyUsageData = useMemo(() => {
    return generateEnergyUsageData(deviceTypes);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deviceTypes, Math.floor(new Date().getMinutes() / 30)]);
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Simulated Energy Usage (Last 24h)</CardTitle>
      </CardHeader>
      <CardContent className="pl-2">
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={energyUsageData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="time"
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value, index) => (index % 6 === 0 ? value : '')}
            />
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value} W`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                borderColor: 'hsl(var(--border))',
                borderRadius: 'var(--radius)',
              }}
              labelStyle={{
                color: 'hsl(var(--foreground))',
              }}
              formatter={(value: number) => [`${value.toFixed(2)} W`, 'Usage']}
            />
            <Bar dataKey="usage" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
