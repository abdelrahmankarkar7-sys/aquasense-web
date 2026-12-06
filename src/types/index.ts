export interface Pond {
  id: number;
  name: string;
  fishType: string;
  fishCount: number;
  capacity: number; // in m3
  dimensions: string;
  status: 'normal' | 'warning' | 'critical';
  sensorsCount: number;
  temp: number;
  ph: number;
  tds: number;
  turbidity: number;
  do: number; // Reference actual DO (mg/L)
  predictedDO: number; // AI predicted DO (mg/L)
  pumpStatus: 'ON' | 'OFF';
  pumpMode: 'auto' | 'manual';
  pumpRuntime: string;
  powerKW: number;
  lastUpdated: string;
}

export interface Alert {
  id: number;
  type: 'critical' | 'warning' | 'info';
  category: string;
  pondId: number;
  pondName: string;
  title: string;
  desc: string;
  time: string;
  isRead: boolean;
  isResolved: boolean;
}

export interface SensorReading {
  timestamp: string;
  temp: number;
  ph: number;
  tds: number;
  turbidity: number;
  doActual: number;
  doPredicted: number;
}
