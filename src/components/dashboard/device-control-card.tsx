'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Settings2, RefreshCw, Lightbulb, Wind, Snowflake, Router } from 'lucide-react';
import { doc, onSnapshot, updateDoc, serverTimestamp, setDoc, collection, query } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import Link from 'next/link';

type DeviceState = {
  status: 'ON' | 'OFF';
  name: string;
  icon: string;
};

const iconMap: Record<string, React.ReactNode> = {
    light: <Lightbulb className="h-5 w-5 text-muted-foreground" />,
    fan: <Wind className="h-5 w-5 text-muted-foreground" />,
    ac: <Snowflake className="h-5 w-5 text-muted-foreground" />,
    default: <Router className="h-5 w-5 text-muted-foreground" />,
};

const getIcon = (icon: string) => {
    return iconMap[icon] || iconMap.default;
}

export default function DeviceControlCard() {
  const [deviceStates, setDeviceStates] = useState<Record<string, DeviceState>>({});
  
  useEffect(() => {
    const q = query(collection(db, 'devices'));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const states: Record<string, DeviceState> = {};
        querySnapshot.forEach((doc) => {
            states[doc.id] = doc.data() as DeviceState;
        });
        setDeviceStates(states);
    });

    return () => unsubscribe();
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

  const deviceIds = Object.keys(deviceStates);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Device Control</CardTitle>
        <Settings2 className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent className="h-[120px] overflow-y-auto pr-2">
        {deviceIds.length > 0 ? (
            <div className="space-y-4 pt-2">
            {deviceIds.map((id) => (
                <div key={id} className="flex items-center justify-between">
                <Label htmlFor={id} className="flex items-center gap-2">
                    {getIcon(deviceStates[id].icon)}
                    <span>{deviceStates[id].name}</span>
                </Label>
                <Switch
                    id={id}
                    checked={deviceStates[id]?.status === 'ON'}
                    onCheckedChange={() => handleToggle(id)}
                />
                </div>
            ))}
            </div>
        ) : (
            <div className="flex h-full flex-col items-center justify-center rounded-lg border-2 border-dashed bg-muted/50 text-center">
                <Router className="h-8 w-8 text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">No devices found.</p>
                <Button asChild variant="link" size="sm">
                    <Link href="/dashboard/devices">Add your first device</Link>
                </Button>
            </div>
        )}
      </CardContent>
       <CardFooter>
        <Button asChild size="sm" className="w-full">
          <Link href="/dashboard/devices">
            <RefreshCw className="mr-2 h-4 w-4" />
            Manage Devices
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
