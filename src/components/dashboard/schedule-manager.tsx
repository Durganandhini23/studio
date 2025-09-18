'use client';

import { useState, useEffect } from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Trash2, PlusCircle, Clock, Calendar, Repeat } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { db } from '@/lib/firebase';
import { collection, onSnapshot } from 'firebase/firestore';

const actionSchema = z.object({
  deviceId: z.string().min(1, 'Device is required'),
  status: z.enum(['ON', 'OFF']),
});

const scheduleSchema = z.object({
  name: z.string().min(1, 'Schedule name is required'),
  startTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:MM)'),
  endTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:MM)'),
  days: z.array(z.string()).min(1, 'At least one day must be selected'),
  actions: z.array(actionSchema).min(1, 'At least one action is required'),
  enabled: z.boolean(),
});

type ScheduleFormValues = z.infer<typeof scheduleSchema>;
type Device = {
  id: string;
  name: string;
};


const dayOptions = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function ScheduleManager() {
  const [schedules, setSchedules] = useState<ScheduleFormValues[]>([]);
  const [availableDevices, setAvailableDevices] = useState<Device[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const q = collection(db, "devices");
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const devicesData: Device[] = [];
      querySnapshot.forEach((doc) => {
        devicesData.push({ id: doc.id, name: doc.data().name });
      });
      setAvailableDevices(devicesData);
    });
    return () => unsubscribe();
  }, []);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<ScheduleFormValues>({
    resolver: zodResolver(scheduleSchema),
    defaultValues: {
      name: '',
      startTime: '',
      endTime: '',
      days: [],
      actions: [],
      enabled: true,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'actions',
  });

  const onSubmit = (data: ScheduleFormValues) => {
    setSchedules([...schedules, data]);
    toast({
      title: 'Schedule Created',
      description: `"${data.name}" has been successfully created.`,
    });
    reset();
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Create New Schedule</CardTitle>
          <CardDescription>
            Define automated device actions based on time and day.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Schedule Name</Label>
                <Input id="name" {...register('name')} placeholder="e.g., Morning Lights" />
                {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
              </div>
              <div className="flex items-center justify-between rounded-lg border p-4">
                <Label htmlFor="enabled" className="flex flex-col gap-1">
                  <span>Enable Schedule</span>
                  <span className="font-normal leading-snug text-muted-foreground">
                    This schedule will run automatically when enabled.
                  </span>
                </Label>
                <Controller
                  control={control}
                  name="enabled"
                  render={({ field }) => (
                    <Switch
                      id="enabled"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  )}
                />
              </div>
            </div>

            <Separator />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="space-y-2">
                <Label className="flex items-center gap-2"><Calendar className="h-4 w-4"/> Days</Label>
                <div className="flex flex-wrap gap-2 pt-2">
                <Controller
                  name="days"
                  control={control}
                  render={({ field }) => (
                    <>
                      {dayOptions.map((day) => (
                        <Button
                          key={day}
                          type="button"
                          variant={field.value.includes(day) ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => {
                            const newDays = field.value.includes(day)
                              ? field.value.filter((d) => d !== day)
                              : [...field.value, day];
                            field.onChange(newDays);
                          }}
                        >
                          {day}
                        </Button>
                      ))}
                    </>
                  )}
                />
                </div>
                 {errors.days && <p className="text-sm text-destructive">{errors.days.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="startTime" className="flex items-center gap-2"><Clock className="h-4 w-4"/> Start Time</Label>
                <Input id="startTime" type="time" {...register('startTime')} />
                 {errors.startTime && <p className="text-sm text-destructive">{errors.startTime.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="endTime" className="flex items-center gap-2"><Clock className="h-4 w-4"/> End Time</Label>
                <Input id="endTime" type="time" {...register('endTime')} />
                 {errors.endTime && <p className="text-sm text-destructive">{errors.endTime.message}</p>}
              </div>
            </div>

            <Separator />

            <div>
              <Label>Actions</Label>
              <div className="space-y-4 pt-2">
                {fields.map((field, index) => (
                  <div key={field.id} className="flex items-center gap-2">
                    <Controller
                      name={`actions.${index}.deviceId`}
                      control={control}
                      render={({ field }) => (
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select device" />
                          </SelectTrigger>
                          <SelectContent>
                            {availableDevices.map((device) => (
                              <SelectItem key={device.id} value={device.id}>
                                {device.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                    <Controller
                       name={`actions.${index}.status`}
                       control={control}
                       render={({ field }) => (
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <SelectTrigger className='w-[120px]'>
                            <SelectValue placeholder="Status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="ON">ON</SelectItem>
                            <SelectItem value="OFF">OFF</SelectItem>
                          </SelectContent>
                        </Select>
                       )}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="text-destructive"
                      onClick={() => remove(index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                 {errors.actions && <p className="text-sm text-destructive">{typeof errors.actions.message === 'string' ? errors.actions.message : 'Please add at least one action'}</p>}

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => append({ deviceId: '', status: 'ON' })}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Action
                </Button>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit">Create Schedule</Button>
          </CardFooter>
        </form>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Active Schedules</CardTitle>
          <CardDescription>
            A list of all your configured schedules.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {schedules.length > 0 ? (
            <div className="space-y-4">
              {schedules.map((schedule, index) => (
                <div key={index} className="flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <p className="font-semibold">{schedule.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {schedule.startTime} - {schedule.endTime} | {schedule.days.join(', ')}
                    </p>
                  </div>
                  <div className='flex items-center gap-4'>
                    <Switch checked={schedule.enabled} />
                     <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="text-destructive"
                      onClick={() => {
                        const newSchedules = schedules.filter((_, i) => i !== index);
                        setSchedules(newSchedules);
                        toast({ title: 'Schedule Removed' });
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex h-[100px] flex-col items-center justify-center rounded-lg border-2 border-dashed bg-muted/50 text-center">
              <Repeat className="h-8 w-8 text-muted-foreground" />
              <p className="mt-2 text-sm text-muted-foreground">You have no active schedules.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
