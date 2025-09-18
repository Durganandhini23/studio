'use client';
import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Lightbulb, Wind, Snowflake, Settings2 } from 'lucide-react';
import { doc, onSnapshot, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const deviceConfig = [
  { id: 'light-1', label: 'Light 1', icon: Lightbulb },
  { id: 'light-2', label: 'Light 2', icon: Lightbulb },
  { id: 'light-3', label: 'Light 3', icon: Lightbulb },
  { id: 'fans', label: 'Fans', icon: Wind },
  { id: 'ac', label: 'A/C', icon: Snowflake },
];

type DeviceState = {
  status: 'ON' | 'OFF';
};

type DeviceControlCardProps = {
  occupancyCount: number;
};

export default function DeviceControlCard({ occupancyCount }: DeviceControlCardProps) {
  const [deviceStates, setDeviceStates] = useState<Record<string, DeviceState>>({
    'light-1': { status: 'OFF' },
    'light-2': { status: 'OFF' },
    'light-3': { status: 'OFF' },
    fans: { status: 'OFF' },
    ac: { status: 'OFF' },
  });

  const isOccupied = occupancyCount > 0;
  const prevIsOccupied = useRef<boolean | null>(null);

  useEffect(() => {
    const unsubscribes = deviceConfig.map((device) => {
      const docRef = doc(db, 'devices', device.id);
      return onSnapshot(docRef, (doc) => {
        if (doc.exists()) {
          setDeviceStates((prev) => ({
            ...prev,
            [device.id]: doc.data() as DeviceState,
          }));
        }
      });
    });

    return () => unsubscribes.forEach((unsub) => unsub());
  }, []);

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
    // On initial load, set the previous occupancy state without triggering automation
    if (prevIsOccupied.current === null) {
      prevIsOccupied.current = isOccupied;
      return;
    }

    // Only run automation when occupancy state changes
    if (isOccupied !== prevIsOccupied.current) {
      if (isOccupied) {
        // Turn ON Light 1 and Fans when occupied
        updateDeviceStatus('light-1', 'ON');
        updateDeviceStatus('fans', 'ON');
      } else {
        // Turn OFF all devices when not occupied
        deviceConfig.forEach((device) => {
          updateDeviceStatus(device.id, 'OFF');
        });
      }
    }
    // Update the previous state for the next render
    prevIsOccupied.current = isOccupied;
  }, [isOccupied]);

  const handleToggle = async (deviceId: string, currentStatus: 'ON' | 'OFF') => {
    const newStatus = currentStatus === 'ON' ? 'OFF' : 'ON';
    await updateDeviceStatus(deviceId, newStatus);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Device Control</CardTitle>
        <Settings2 className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="space-y-4 pt-2">
          {deviceConfig.map((device) => (
            <div key={device.id} className="flex items-center justify-between">
              <Label htmlFor={device.id} className="flex items-center gap-2">
                <device.icon className="h-5 w-5 text-muted-foreground" />
                <span>{device.label}</span>
              </Label>
              <Switch
                id={device.id}
                checked={deviceStates[device.id]?.status === 'ON'}
                onCheckedChange={() => handleToggle(device.id, deviceStates[device.id]?.status)}
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
