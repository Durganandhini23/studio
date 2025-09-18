'use client';
import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Lightbulb, Wind, Snowflake, Settings2, RefreshCw } from 'lucide-react';
import { doc, onSnapshot, updateDoc, serverTimestamp, setDoc } from 'firebase/firestore';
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

const automationSequence = [
  { 'light-1': 'ON', 'light-2': 'ON', 'light-3': 'ON', fans: 'OFF', ac: 'ON' },
  { 'light-1': 'ON', 'light-2': 'OFF', 'light-3': 'OFF', fans: 'ON', ac: 'ON' },
  { 'light-1': 'ON', 'light-2': 'ON', 'light-3': 'ON', fans: 'OFF', ac: 'ON' },
  { 'light-1': 'ON', 'light-2': 'OFF', 'light-3': 'OFF', fans: 'OFF', ac: 'ON' },
];

export default function DeviceControlCard() {
  const [deviceStates, setDeviceStates] = useState<Record<string, DeviceState>>({});
  const [sequenceIndex, setSequenceIndex] = useState(0);

  useEffect(() => {
    const unsubscribes = deviceConfig.map((device) => {
      const docRef = doc(db, 'devices', device.id);
      return onSnapshot(docRef, (doc) => {
        if (doc.exists()) {
          setDeviceStates((prev) => ({
            ...prev,
            [device.id]: doc.data() as DeviceState,
          }));
        } else {
          // If the document doesn't exist, create it with a default state
          const defaultStatus = device.id === 'light-1' || device.id === 'ac' ? 'ON' : 'OFF';
           setDoc(docRef, { status: defaultStatus, lastUpdated: serverTimestamp() });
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
      // If the document doesn't exist, create it.
      if ((error as any).code === 'not-found') {
        try {
          await setDoc(docRef, { status: newStatus, lastUpdated: serverTimestamp() });
        } catch (e) {
          console.error(`Error creating device ${deviceId} document: `, e);
        }
      }
    }
  };

  const handleToggle = async (deviceId: string) => {
    const currentStatus = deviceStates[deviceId]?.status || 'OFF';
    const newStatus = currentStatus === 'ON' ? 'OFF' : 'ON';
    await updateDeviceStatus(deviceId, newStatus);
  };
  
  const handleCycle = () => {
    const nextState = automationSequence[sequenceIndex];
    Object.entries(nextState).forEach(([deviceId, status]) => {
      updateDeviceStatus(deviceId, status as 'ON' | 'OFF');
    });
    setSequenceIndex((prevIndex) => (prevIndex + 1) % automationSequence.length);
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
                onCheckedChange={() => handleToggle(device.id)}
              />
            </div>
          ))}
        </div>
      </CardContent>
       <CardFooter>
        <Button size="sm" className="w-full" onClick={handleCycle}>
          <RefreshCw className="mr-2 h-4 w-4" />
          Cycle Devices
        </Button>
      </CardFooter>
    </Card>
  );
}
