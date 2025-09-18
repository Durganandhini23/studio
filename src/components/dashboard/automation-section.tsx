'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { doc, onSnapshot, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Users, Zap, Wind, Lightbulb, Snowflake } from 'lucide-react';

const deviceConfig = [
  { id: 'light-1', label: 'Lights', icon: Lightbulb },
  { id: 'fans', label: 'Fans', icon: Wind },
  { id: 'ac', label: 'A/C', icon: Snowflake },
];

export default function AutomationSection() {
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
    const prevIsOccupied = useRef<boolean | null>(null);

    const updateDeviceStatus = async (deviceId: string, newStatus: 'ON' | 'OFF') => {
        const docRef = doc(db, 'devices', deviceId);
        try {
        await updateDoc(docRef, {
            status: newStatus,
            lastUpdated: serverTimestamp(),
        });
        } catch (error) {
        console.error(`Error updating device ${deviceId} status: `, error);
        }
    };

    useEffect(() => {
        if (prevIsOccupied.current === null) {
        prevIsOccupied.current = isOccupied;
        return;
        }
        if (isOccupied !== prevIsOccupied.current) {
        if (isOccupied) {
            updateDeviceStatus('light-1', 'ON');
            updateDeviceStatus('fans', 'ON');
        } else {
            deviceConfig.forEach((device) => {
            updateDeviceStatus(device.id, 'OFF');
            });
        }
        }
        prevIsOccupied.current = isOccupied;
    }, [isOccupied]);

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Occupancy-Based Automation</CardTitle>
          <CardDescription>
            Automatically control devices based on room occupancy.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-muted-foreground"/>
                <Label htmlFor="occupancy-automation">Enable Occupancy Automation</Label>
            </div>
            <Switch id="occupancy-automation" defaultChecked />
          </div>
          <div className="p-4">
            <h3 className="mb-4 text-lg font-medium">Automation Rules</h3>
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <p className="text-sm">When room becomes <span className="font-semibold text-green-500">occupied</span>, turn on:</p>
                    <div className="flex items-center gap-4">
                        <Lightbulb className="h-5 w-5 text-yellow-400"/>
                        <Wind className="h-5 w-5 text-blue-400"/>
                    </div>
                </div>
                 <div className="flex items-center justify-between">
                    <p className="text-sm">When room becomes <span className="font-semibold text-muted-foreground">empty</span>, turn off:</p>
                    <div className="flex items-center gap-4">
                        <Lightbulb className="h-5 w-5"/>
                        <Wind className="h-5 w-5"/>
                        <Snowflake className="h-5 w-5"/>
                    </div>
                </div>
            </div>
          </div>
        </CardContent>
        <CardFooter>
            <p className="text-xs text-muted-foreground">
                These rules are automatically applied. You can disable this automation at any time using the toggle above.
            </p>
        </CardFooter>
      </Card>

       <Card>
        <CardHeader>
          <CardTitle>Energy Saving Schedules</CardTitle>
          <CardDescription>
            Set schedules to optimize energy usage. (Coming Soon)
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex h-[150px] flex-col items-center justify-center rounded-lg border-2 border-dashed bg-muted/50 text-center">
                <Zap className="h-8 w-8 text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">Scheduling features will be available here.</p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
