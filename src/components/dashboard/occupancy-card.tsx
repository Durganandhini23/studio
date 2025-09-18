'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users } from 'lucide-react';

type OccupancyCardProps = {
  occupancyCount: number;
};

export default function OccupancyCard({ occupancyCount }: OccupancyCardProps) {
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
