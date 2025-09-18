'use client';

import { useState, useEffect } from 'react';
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
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from '@/components/ui/select';
import {
  Trash2,
  PlusCircle,
  Router,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { db } from '@/lib/firebase';
import { collection, onSnapshot, addDoc, deleteDoc, doc, serverTimestamp, updateDoc } from 'firebase/firestore';


type Device = {
  id: string;
  name: string;
  status: 'ON' | 'OFF';
  icon: string;
};

const iconOptions = ['light', 'fan', 'ac', 'default'];

export default function DeviceManager() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [newDeviceName, setNewDeviceName] = useState('');
  const [newDeviceIcon, setNewDeviceIcon] = useState('default');
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const q = collection(db, "devices");
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const devicesData: Device[] = [];
      querySnapshot.forEach((doc) => {
        devicesData.push({ id: doc.id, ...doc.data() } as Device);
      });
      setDevices(devicesData);
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, []);


  const handleAddDevice = async () => {
    if (!newDeviceName.trim()) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Device Name cannot be empty.',
      });
      return;
    }
    try {
        await addDoc(collection(db, 'devices'), {
            name: newDeviceName.trim(),
            status: 'OFF',
            icon: newDeviceIcon,
            createdAt: serverTimestamp(),
        });

        setNewDeviceName('');
        setNewDeviceIcon('default');
        toast({
            title: 'Device Added',
            description: `${newDeviceName.trim()} has been added.`,
        });
    } catch (error) {
        toast({
            variant: 'destructive',
            title: 'Error adding device',
            description: (error as Error).message,
        });
    }
  };

  const handleRemoveDevice = async (id: string) => {
    try {
        await deleteDoc(doc(db, "devices", id));
        toast({
          title: 'Device Removed',
        });
    } catch (error) {
        toast({
            variant: 'destructive',
            title: 'Error removing device',
            description: (error as Error).message,
        });
    }
  };
  
  const handleToggle = async (id: string, currentStatus: 'ON' | 'OFF') => {
    const newStatus = currentStatus === 'ON' ? 'OFF' : 'ON';
    const docRef = doc(db, 'devices', id);
    try {
      await updateDoc(docRef, {
        status: newStatus,
        lastUpdated: serverTimestamp(),
      });
    } catch (error) {
       toast({
            variant: 'destructive',
            title: 'Error updating device',
            description: (error as Error).message,
        });
    }
  };


  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Device Management</CardTitle>
          <CardDescription>
            Configure and manage connected IoT devices. Add a device to see it on your dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isLoading ? (
             <p>Loading devices...</p>
          ) : devices.length > 0 ? (
            devices.map((device) => (
            <div
              key={device.id}
              className="flex flex-col gap-2 rounded-lg border p-3 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-2 flex-1">
                <Router className="h-5 w-5 text-muted-foreground"/>
                <p className="font-semibold">{device.name}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div
                    className={`h-2 w-2 rounded-full ${
                      device.status === 'ON'
                        ? 'bg-green-500'
                        : 'bg-gray-400'
                    }`}
                  />
                  <span className="text-xs text-muted-foreground">
                    {device.status}
                  </span>
                </div>
                <Switch checked={device.status === 'ON'} onCheckedChange={() => handleToggle(device.id, device.status)} />
                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleRemoveDevice(device.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))) : (
            <div className="flex h-[150px] flex-col items-center justify-center rounded-lg border-2 border-dashed bg-muted/50 text-center">
              <Router className="h-12 w-12 text-muted-foreground" />
              <p className="mt-4 text-sm text-muted-foreground">You have no devices yet.</p>
              <p className="text-sm text-muted-foreground">Click "Add Device" to get started.</p>
            </div>
          )}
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
                  Enter the details for your new IoT device. This will register it in Firestore.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                 <div className="space-y-2">
                    <Label htmlFor="new-device-name">Device Name</Label>
                    <Input id="new-device-name" placeholder="e.g., Bedroom Light" value={newDeviceName} onChange={(e) => setNewDeviceName(e.target.value)} />
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="new-device-icon">Device Icon</Label>
                    <Select value={newDeviceIcon} onValueChange={setNewDeviceIcon}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select an icon" />
                        </SelectTrigger>
                        <SelectContent>
                            {iconOptions.map((icon) => (
                            <SelectItem key={icon} value={icon}>
                                {icon.charAt(0).toUpperCase() + icon.slice(1)}
                            </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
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
    </div>
  );
}
