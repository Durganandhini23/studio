import type { Notification } from '@/lib/types';

export const energyUsageData = [
  { time: '00:00', usage: 2.3 },
  { time: '01:00', usage: 2.1 },
  { time: '02:00', usage: 2.0 },
  { time: '03:00', usage: 1.9 },
  { time: '04:00', usage: 1.8 },
  { time: '05:00', usage: 2.2 },
  { time: '06:00', usage: 3.5 },
  { time: '07:00', usage: 5.1 },
  { time: '08:00', usage: 6.8 },
  { time: '09:00', usage: 7.2 },
  { time: '10:00', usage: 7.5 },
  { time: '11:00', usage: 7.3 },
  { time: '12:00', usage: 6.9 },
  { time: '13:00', usage: 7.0 },
  { time: '14:00', usage: 7.1 },
  { time: '15:00', usage: 6.8 },
  { time: '16:00', usage: 6.5 },
  { time: '17:00', usage: 6.9 },
  { time: '18:00', usage: 6.2 },
  { time: '19:00', usage: 5.4 },
  { time: '20:00', usage: 4.3 },
  { time: '21:00', usage: 3.8 },
  { time: '22:00', usage: 3.1 },
  { time: '23:00', usage: 2.5 },
];

export const initialNotifications: Notification[] = [
  {
    id: 1,
    message: 'Maintenance scheduled for AC unit in Zone C.',
    time: '15 mins ago',
    type: 'info',
  },
  {
    id: 2,
    message: 'System update complete. All services are operational.',
    time: '1 hour ago',
    type: 'success',
  },
];

export const historicalOccupancyData = JSON.stringify([
  { date: '2023-10-01', count: 15 },
  { date: '2023-10-02', count: 18 },
  { date: '2023-10-03', count: 22 },
  { date: '2023-10-04', count: 20 },
  { date: '2023-10-05', count: 25 },
  { date: '2023-10-06', count: 12 },
  { date: '2023-10-07', count: 8 },
  { date: '2023-10-08', count: 17 },
  { date: '2023-10-09', count: 21 },
  { date: '2023-10-10', count: 24 },
]);
