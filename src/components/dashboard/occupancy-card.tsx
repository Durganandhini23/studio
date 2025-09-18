'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users } from 'lucide-react';

export default function OccupancyCard() {
  const [occupancyCount, setOccupancyCount] = useState(18);

  useEffect(() => {
    const interval = setInterval(() => {
      setOccupancyCount((prev) => {
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const newCount = prev + change;
        return newCount < 0 ? 0 : newCount;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  
  const isOccupied = occupancyCount > 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Live Occupancy</CardTitle>
        <Users className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{occupancyCount}</div>
        <p
          className={`text-xs ${
            isOccupied ? 'text-green-500' : 'text-muted-foreground'
          }`}
        >
          {isOccupied ? 'Status: Occupied' : 'Status: Empty'}
        </p>
      </CardContent>
    </Card>
  );
}
