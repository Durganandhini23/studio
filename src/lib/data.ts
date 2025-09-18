import type { Notification } from '@/lib/types';

const generateRandomUsage = (base: number, variance: number) => {
  return Math.max(0, base + (Math.random() - 0.5) * variance);
};

const deviceWattage = {
  light: { base: 100, variance: 400 }, // Stays below 500W
  fan: { base: 400, variance: 500 }, // Stays below 1000W
  ac: { base: 5000, variance: 4000 }, // Stays within 1000-9000W
  general: { base: 50, variance: 50 },
};

export const generateEnergyUsageData = (deviceTypes: string[]) => {
  const timeLabels = Array.from({ length: 48 }, (_, i) => {
    const hour = Math.floor(i / 2);
    const minute = i % 2 === 0 ? '00' : '30';
    return `${String(hour).padStart(2, '0')}:${minute}`;
  });

  // Calculate total base and variance from all devices
  let totalBase = 0;
  let totalVariance = 0;
  
  if (deviceTypes.length === 0) {
    // Default mock data if no devices are present
     deviceTypes.push('general');
  }

  deviceTypes.forEach(type => {
    const config = deviceWattage[type as keyof typeof deviceWattage] || deviceWattage.general;
    totalBase += config.base;
    totalVariance += config.variance;
  });
  
  const hourlyPattern = [
    0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.3, 0.3, 0.4, 0.4, 0.5, 0.6, 0.7, 0.8, 
    0.9, 1.0, 1.1, 1.2, 1.2, 1.2, 1.1, 1.1, 1.0, 1.0, 0.9, 0.9, 0.9, 0.9, 1.0, 1.1, 
    1.2, 1.2, 1.1, 1.0, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.4, 0.3, 0.3, 0.2, 0.2, 0.2
  ];


  return timeLabels.map((time, index) => {
    const usage = generateRandomUsage(totalBase, totalVariance) * hourlyPattern[index];
    return { time, usage: parseFloat(usage.toFixed(2)) };
  });
};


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
