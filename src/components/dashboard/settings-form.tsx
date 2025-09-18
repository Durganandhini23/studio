'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import {
  LogOut,
  Edit,
  Trash2,
  Bell,
  Sun,
  Moon,
  PlusCircle,
  Router,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type Device = {
  id: string;
  name: string;
  status: 'Online' | 'Offline';
};

const initialDevices: Device[] = [
  { id: 'lights-living-room', name: 'Living Room Lights', status: 'Online' },
  { id: 'fan-bedroom', name: 'Bedroom Fan', status: 'Online' },
  { id: 'ac-main', name: 'Main A/C Unit', status: 'Offline' },
  { id: 'sensor-occupancy-1', name: 'Occupancy Sensor 1', status: 'Online' },
];

export default function SettingsForm() {
  const [devices, setDevices] = useState<Device[]>(initialDevices);
  const [newDeviceName, setNewDeviceName] = useState('');
  const [newDeviceId, setNewDeviceId] = useState('');
  const { toast } = useToast();

  const handleAddDevice = () => {
    if (!newDeviceName.trim() || !newDeviceId.trim()) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Device Name and ID cannot be empty.',
      });
      return;
    }
    const newDevice: Device = {
      id: newDeviceId.trim().toLowerCase().replace(/\s+/g, '-'),
      name: newDeviceName.trim(),
      status: 'Offline',
    };
    setDevices([...devices, newDevice]);
    setNewDeviceName('');
    setNewDeviceId('');
    toast({
      title: 'Device Added',
      description: `${newDevice.name} has been added.`,
    });
  };

  const handleRemoveDevice = (id: string) => {
    setDevices(devices.filter((device) => device.id !== id));
    toast({
      title: 'Device Removed',
    });
  };
  

  return (
    <div className="space-y-8">
      {/* User Account & Authentication */}
      <Card>
        <CardHeader>
          <CardTitle>User Account</CardTitle>
          <CardDescription>
            Manage your account and authentication settings.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src="https://storage.googleapis.com/project-spark-341015.appspot.com/7123/t/c5d1e2f73809071c8430b3d81b219b5247321520630b42cce452a393967d64b5/22421714188569854.jpg" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">demo@ecoview.com</p>
              <p className="text-sm text-muted-foreground">Administrator</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            <Button variant="outline">
              <Edit className="mr-2 h-4 w-4" /> Edit Profile
            </Button>
            <Button variant="outline">Change Password</Button>
            <Button variant="destructive" className="sm:ml-auto">
              <LogOut className="mr-2 h-4 w-4" /> Log Out
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Device Management */}
      <Card>
        <CardHeader>
          <CardTitle>Device Management</CardTitle>
          <CardDescription>
            Configure and manage connected IoT devices.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {devices.map((device) => (
            <div
              key={device.id}
              className="flex flex-col gap-2 rounded-lg border p-3 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-2 flex-1">
                <Router className="h-5 w-5 text-muted-foreground"/>
                <Input defaultValue={device.name} className="border-none px-1" />
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div
                    className={`h-2 w-2 rounded-full ${
                      device.status === 'Online'
                        ? 'bg-green-500'
                        : 'bg-gray-400'
                    }`}
                  />
                  <span className="text-xs text-muted-foreground">
                    {device.status}
                  </span>
                </div>
                <Switch defaultChecked={device.status === 'Online'} />
                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleRemoveDevice(device.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
        <CardFooter>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="w-full sm:w-auto">
                <PlusCircle className="mr-2 h-4 w-4" /> Add Device
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add a New Device</DialogTitle>
                <DialogDescription>
                  Enter the details for your new IoT device. The Device ID should be unique.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                 <div className="space-y-2">
                    <Label htmlFor="new-device-name">Device Name</Label>
                    <Input id="new-device-name" placeholder="e.g., Bedroom Light" value={newDeviceName} onChange={(e) => setNewDeviceName(e.target.value)} />
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="new-device-id">Device ID</Label>
                    <Input id="new-device-id" placeholder="e.g., light-bedroom-1" value={newDeviceId} onChange={(e) => setNewDeviceId(e.target.value)} />
                  </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="secondary">Cancel</Button>
                </DialogClose>
                 <DialogClose asChild>
                  <Button onClick={handleAddDevice}>Add Device</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardFooter>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>
            Choose how you want to be notified.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border p-4">
            <Label htmlFor="high-energy-alert">High Energy Usage Alert</Label>
            <Switch id="high-energy-alert" defaultChecked />
          </div>
          <div className="flex items-center justify-between rounded-lg border p-4">
            <Label htmlFor="occupancy-limit-alert">Occupancy Limit Alert</Label>
            <Switch id="occupancy-limit-alert" />
          </div>
          <div className="flex items-center justify-between rounded-lg border p-4">
            <Label htmlFor="malfunction-alert">Device Malfunction Alert</Label>
            <Switch id="malfunction-alert" defaultChecked />
          </div>
          <Separator />
          <div>
            <Label className="mb-2 block">Delivery Method</Label>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center space-x-2">
                <Switch id="email-notify" defaultChecked />
                <Label htmlFor="email-notify">Email</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="sms-notify" />
                <Label htmlFor="sms-notify">SMS</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="app-notify" defaultChecked />
                <Label htmlFor="app-notify">App Notification</Label>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Energy Management Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Energy Management</CardTitle>
          <CardDescription>
            Optimize energy consumption based on your preferences.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-2">
            <Label htmlFor="energy-mode">Energy Saving Mode</Label>
            <Select defaultValue="aggressive">
              <SelectTrigger id="energy-mode">
                <SelectValue placeholder="Select a mode" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="normal">Normal</SelectItem>
                <SelectItem value="aggressive">Aggressive</SelectItem>
                <SelectItem value="custom">Custom</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="power-limit">
              Maximum Allowed Power Consumption (kWh)
            </Label>
            <div className="flex items-center gap-4">
              <Slider
                id="power-limit"
                defaultValue={[50]}
                max={100}
                step={1}
                className="flex-1"
              />
              <span className="w-12 text-right font-medium">50 kWh</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="auto-switch-off">
              Auto-switch off devices when room is empty
            </Label>
            <Switch id="auto-switch-off" defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* System Settings */}
      <Card>
        <CardHeader>
          <CardTitle>System Settings</CardTitle>
          <CardDescription>
            Adjust system-wide settings and preferences.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="timezone">Timezone</Label>
              <Select defaultValue="pst">
                <SelectTrigger id="timezone">
                  <SelectValue placeholder="Select timezone" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pst">
                    (GMT-08:00) Pacific Time
                  </SelectItem>
                  <SelectItem value="est">
                    (GMT-05:00) Eastern Time
                  </SelectItem>
                  <SelectItem value="gmt">
                    (GMT+00:00) Greenwich Mean Time
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="date-format">Date Format</Label>
              <Select defaultValue="mm-dd-yyyy">
                <SelectTrigger id="date-format">
                  <SelectValue placeholder="Select date format" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mm-dd-yyyy">MM/DD/YYYY</SelectItem>
                  <SelectItem value="dd-mm-yyyy">DD/MM/YYYY</SelectItem>
                  <SelectItem value="yyyy-mm-dd">YYYY-MM-DD</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex items-center justify-between pt-2">
            <Label>Theme</Label>
            <div className="flex items-center gap-2">
              <Sun className="h-5 w-5" />
              <Switch id="dark-mode" />
              <Moon className="h-5 w-5" />
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="outline">Export Logs</Button>
        </CardFooter>
      </Card>

      {/* Save & Reset Options */}
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button variant="destructive" className="order-2 sm:order-1">
          Reset to Default
        </Button>
        <Button size="lg" className="order-1 sm:order-2 bg-green-600 hover:bg-green-700">
          Save Changes
        </Button>
      </div>
    </div>
  );
}
