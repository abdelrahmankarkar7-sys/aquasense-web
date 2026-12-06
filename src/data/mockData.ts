import { Pond, Alert, SensorReading } from '../types';

export const initialPonds: Pond[] = [
  {
    id: 1,
    name: "حوض #1 - بلطي نيلي ممتاز",
    fishType: "بلطي نيلي (Nile Tilapia)",
    fishCount: 12000,
    capacity: 450,
    dimensions: "20m × 15m × 1.5m",
    status: "normal",
    sensorsCount: 5,
    temp: 26.8,
    ph: 7.4,
    tds: 485,
    turbidity: 18.5,
    do: 6.4,
    predictedDO: 6.1,
    pumpStatus: "ON",
    pumpMode: "auto",
    pumpRuntime: "4h 20m",
    powerKW: 1.1,
    lastUpdated: "الآن"
  },
  {
    id: 2,
    name: "حوض #2 - تحضين بلطي",
    fishType: "بلطي نيلي (إصبعيات)",
    fishCount: 15000,
    capacity: 350,
    dimensions: "18m × 12m × 1.6m",
    status: "warning",
    sensorsCount: 5,
    temp: 27.6,
    ph: 7.2,
    tds: 512,
    turbidity: 22.0,
    do: 5.1,
    predictedDO: 4.2,
    pumpStatus: "OFF",
    pumpMode: "auto",
    pumpRuntime: "6h 45m",
    powerKW: 1.5,
    lastUpdated: "منذ دقيقة"
  },
  {
    id: 3,
    name: "حوض #3 - بلطي أحمر",
    fishType: "بلطي أحمر (Red Tilapia)",
    fishCount: 10000,
    capacity: 400,
    dimensions: "20m × 12m × 1.7m",
    status: "normal",
    sensorsCount: 5,
    temp: 26.2,
    ph: 7.5,
    tds: 460,
    turbidity: 16.0,
    do: 6.3,
    predictedDO: 6.2,
    pumpStatus: "ON",
    pumpMode: "auto",
    pumpRuntime: "3h 10m",
    powerKW: 1.2,
    lastUpdated: "الآن"
  },
  {
    id: 4,
    name: "حوض #4 - تسمين نهائي",
    fishType: "بلطي نيلي تجاري",
    fishCount: 9000,
    capacity: 500,
    dimensions: "25m × 15m × 1.8m",
    status: "normal",
    sensorsCount: 5,
    temp: 26.5,
    ph: 7.3,
    tds: 495,
    turbidity: 19.0,
    do: 6.1,
    predictedDO: 5.9,
    pumpStatus: "OFF",
    pumpMode: "manual",
    pumpRuntime: "5h 15m",
    powerKW: 1.4,
    lastUpdated: "منذ دقيقتين"
  }
];

export const initialAlerts: Alert[] = [
  {
    id: 101,
    type: "warning",
    category: "توقع أكسجين",
    pondId: 2,
    pondName: "حوض #2 - تحضين بلطي",
    title: "توقع انخفاض الأكسجين الذائب (AI Early Warning)",
    desc: "يتنبأ موديل Random Forest بانخفاض DO إلى 4.2 mg/L خلال 30 دقيقة بسبب حرارة المياه وكثافة الأسماك.",
    time: "منذ 8 دقائق",
    isRead: false,
    isResolved: false
  },
  {
    id: 102,
    type: "critical",
    category: "جودة المياه",
    pondId: 2,
    pondName: "حوض #2 - تحضين بلطي",
    title: "ارتفاع درجة الحرارة ومؤشر العكارة",
    desc: "وصلت حرارة المياه إلى 27.6 °C مع ارتفاع العكارة إلى 22.0 NTU؛ يوصى بمراقبة الأكسجين وتنشيط التهوية.",
    time: "منذ 25 دقيقة",
    isRead: false,
    isResolved: false
  },
  {
    id: 103,
    type: "info",
    category: "نظام التحكم",
    pondId: 1,
    pondName: "حوض #1 - بلطي نيلي ممتاز",
    title: "تشغيل مضخة الهواء آلياً",
    desc: "تم تشغيل نظام التهوية الذكي وفق جدول التبديل الدوري للحفاظ على تشبع الأكسجين.",
    time: "منذ ساعة",
    isRead: true,
    isResolved: true
  }
];

export const sampleTelemetryHistory: SensorReading[] = [
  { timestamp: '18:00', temp: 25.8, ph: 7.3, tds: 470, turbidity: 16.0, doActual: 6.8, doPredicted: 6.7 },
  { timestamp: '19:00', temp: 26.2, ph: 7.4, tds: 475, turbidity: 17.5, doActual: 6.7, doPredicted: 6.6 },
  { timestamp: '20:00', temp: 26.5, ph: 7.4, tds: 480, turbidity: 18.0, doActual: 6.5, doPredicted: 6.4 },
  { timestamp: '21:00', temp: 26.8, ph: 7.4, tds: 485, turbidity: 18.5, doActual: 6.4, doPredicted: 6.2 },
  { timestamp: '21:15', temp: 26.8, ph: 7.4, tds: 485, turbidity: 18.5, doActual: 6.2, doPredicted: 5.85 },
  { timestamp: '+15m (AI)', temp: 27.0, ph: 7.4, tds: 490, turbidity: 19.0, doActual: 5.85, doPredicted: 5.85 },
  { timestamp: '+30m (AI)', temp: 27.2, ph: 7.3, tds: 495, turbidity: 19.5, doActual: 5.4, doPredicted: 5.4 },
  { timestamp: '+60m (AI)', temp: 27.5, ph: 7.3, tds: 500, turbidity: 20.0, doActual: 4.8, doPredicted: 4.8 }
];
