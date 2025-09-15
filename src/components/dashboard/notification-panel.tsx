'use client';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bell, AlertTriangle, Info, CheckCircle, Loader2 } from 'lucide-react';
import { runAnomalyDetection } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { initialNotifications } from '@/lib/data';
import type { Notification } from '@/lib/types';

const iconMap = {
  alert: <AlertTriangle className="h-5 w-5 text-destructive" />,
  info: <Info className="h-5 w-5 text-blue-500" />,
  success: <CheckCircle className="h-5 w-5 text-green-500" />,
};

export default function NotificationPanel() {
  const { toast } = useToast();
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckAnomalies = async () => {
    setIsLoading(true);
    const result = await runAnomalyDetection();
    if (result.isAnomaly) {
      const newNotification: Notification = {
        id: Date.now(),
        message: result.notificationMessage,
        time: 'Just now',
        type: 'alert',
      };
      setNotifications((prev) => [newNotification, ...prev]);
      toast({
        variant: 'destructive',
        title: 'Anomaly Detected!',
        description: result.anomalyDescription,
      });
    } else {
      toast({
        title: 'System Check Complete',
        description: 'No energy usage anomalies detected.',
      });
    }
    setIsLoading(false);
  };

  return (
    <Card className="lg:col-span-2">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Notifications</CardTitle>
        <Bell className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent className="h-[120px] overflow-y-auto pr-2">
        <div className="space-y-4">
          {notifications.map((notification) => (
            <div key={notification.id} className="flex items-start gap-3">
              <div>{iconMap[notification.type]}</div>
              <div className="flex-1">
                <p className="text-sm">{notification.message}</p>
                <p className="text-xs text-muted-foreground">{notification.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Button size="sm" className="w-full" onClick={handleCheckAnomalies} disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <AlertTriangle className="mr-2 h-4 w-4" />
          )}
          Check for Anomalies
        </Button>
      </CardFooter>
    </Card>
  );
}