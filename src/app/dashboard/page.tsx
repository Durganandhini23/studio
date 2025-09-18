'use client';

import { useState, useEffect } from 'react';
import OccupancyCard from '@/components/dashboard/occupancy-card';
import DeviceControlCard from '@/components/dashboard/device-control-card';
import EnergyUsageChart from '@/components/dashboard/energy-usage-chart';
import NotificationPanel from '@/components/dashboard/notification-panel';
import UpcomingSchedulesCard from '@/components/dashboard/upcoming-schedules-card';
import { collection, onSnapshot, query } from 'firebase/firestore';
import { db } from '@/lib/firebase';

type Device = {
  id: string;
  type: string;
};

export default function DashboardPage() {
  const [occupancyCount, setOccupancyCount] = useState(18);
  const [devices, setDevices] = useState<Device[]>([]);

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

  useEffect(() => {
    const q = query(collection(db, 'devices'));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const deviceData: Device[] = [];
      querySnapshot.forEach((doc) => {
        deviceData.push({ id: doc.id, ...doc.data() } as Device);
      });
      setDevices(deviceData);
    });
    return () => unsubscribe();
  }, []);


  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <OccupancyCard occupancyCount={occupancyCount} />
        <DeviceControlCard />
        <UpcomingSchedulesCard />
        <NotificationPanel />
      </div>
      <div className="grid gap-4">
        {devices.length > 0 && <EnergyUsageChart deviceTypes={devices.map(d => d.type)} />}
      </div>
    </div>
  );
}
