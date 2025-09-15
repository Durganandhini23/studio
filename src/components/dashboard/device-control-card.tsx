'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Lightbulb, Wind, Snowflake, Settings2 } from 'lucide-react';

const devices = [
  { id: 'lights', label: 'Lights', icon: Lightbulb, defaultChecked: true },
  { id: 'fans', label: 'Fans', icon: Wind, defaultChecked: true },
  { id: 'ac', label: 'A/C', icon: Snowflake, defaultChecked: false },
];

export default function DeviceControlCard() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Device Control</CardTitle>
        <Settings2 className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="space-y-4 pt-2">
          {devices.map((device) => (
            <div key={device.id} className="flex items-center justify-between">
              <Label htmlFor={device.id} className="flex items-center gap-2">
                <device.icon className="h-5 w-5 text-muted-foreground" />
                <span>{device.label}</span>
              </Label>
              <Switch id={device.id} defaultChecked={device.defaultChecked} />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}