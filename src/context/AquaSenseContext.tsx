import React, { createContext, useContext, useState, useEffect } from 'react';
import { Pond, Alert } from '../types';
import { initialPonds, initialAlerts } from '../data/mockData';

interface AquaSenseContextType {
  ponds: Pond[];
  alerts: Alert[];
  globalControlMode: 'auto' | 'manual';
  isEnglish: boolean;
  toggleLanguage: () => void;
  setGlobalControlMode: (mode: 'auto' | 'manual') => void;
  togglePumpState: (pondId: number, state: boolean) => void;
  togglePondMode: (pondId: number) => void;
  addPond: (pond: Omit<Pond, 'id'>) => void;
  updatePond: (id: number, pond: Partial<Pond>) => void;
  deletePond: (id: number) => void;
  resolveAlert: (id: number) => void;
  deleteAlert: (id: number) => void;
  markAllAlertsAsRead: () => void;
  simulateTelemetry: () => void;
  resetDemoData: () => void;
}

const AquaSenseContext = createContext<AquaSenseContextType | undefined>(undefined);

export const AquaSenseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [ponds, setPonds] = useState<Pond[]>(() => {
    const saved = localStorage.getItem('aquasense_ponds');
    return saved ? JSON.parse(saved) : initialPonds;
  });

  const [alerts, setAlerts] = useState<Alert[]>(() => {
    const saved = localStorage.getItem('aquasense_alerts');
    return saved ? JSON.parse(saved) : initialAlerts;
  });

  const [globalControlMode, setGlobalControlMode] = useState<'auto' | 'manual'>('auto');
  const [isEnglish, setIsEnglish] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('aquasense_ponds', JSON.stringify(ponds));
  }, [ponds]);

  useEffect(() => {
    localStorage.setItem('aquasense_alerts', JSON.stringify(alerts));
  }, [alerts]);

  const toggleLanguage = () => setIsEnglish(prev => !prev);

  const togglePumpState = (pondId: number, state: boolean) => {
    setPonds(prev => prev.map(p => p.id === pondId ? { ...p, pumpStatus: state ? 'ON' : 'OFF' } : p));
  };

  const togglePondMode = (pondId: number) => {
    setPonds(prev => prev.map(p => p.id === pondId ? { ...p, pumpMode: p.pumpMode === 'auto' ? 'manual' : 'auto' } : p));
  };

  const addPond = (newPondData: Omit<Pond, 'id'>) => {
    const newPond: Pond = {
      ...newPondData,
      id: Date.now(),
      temp: 26.5,
      ph: 7.4,
      tds: 480,
      turbidity: 18.0,
      do: 6.2,
      predictedDO: 6.0,
      pumpStatus: 'OFF',
      pumpMode: 'auto',
      pumpRuntime: '0h 0m',
      powerKW: 1.2,
      lastUpdated: 'الآن'
    };
    setPonds(prev => [...prev, newPond]);
  };

  const updatePond = (id: number, updated: Partial<Pond>) => {
    setPonds(prev => prev.map(p => p.id === id ? { ...p, ...updated } : p));
  };

  const deletePond = (id: number) => {
    setPonds(prev => prev.filter(p => p.id !== id));
  };

  const resolveAlert = (id: number) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, isResolved: true } : a));
  };

  const deleteAlert = (id: number) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  };

  const markAllAlertsAsRead = () => {
    setAlerts(prev => prev.map(a => ({ ...a, isRead: true })));
  };

  const simulateTelemetry = () => {
    setPonds(prev => prev.map(p => {
      const deltaTemp = +(Math.random() * 0.4 - 0.2).toFixed(1);
      const deltaDo = p.pumpStatus === 'ON' ? 0.1 : -(Math.random() * 0.1 - 0.05);
      const newDo = Math.min(8.0, Math.max(4.0, +(p.do + deltaDo).toFixed(2)));
      
      // Auto safety trigger
      let pumpState = p.pumpStatus;
      if (newDo < 5.0 && p.pumpMode === 'auto' && pumpState === 'OFF') {
        pumpState = 'ON';
      }

      return {
        ...p,
        temp: +(p.temp + deltaTemp).toFixed(1),
        do: newDo,
        pumpStatus: pumpState
      };
    }));
  };

  const resetDemoData = () => {
    localStorage.removeItem('aquasense_ponds');
    localStorage.removeItem('aquasense_alerts');
    setPonds(initialPonds);
    setAlerts(initialAlerts);
  };

  return (
    <AquaSenseContext.Provider value={{
      ponds,
      alerts,
      globalControlMode,
      isEnglish,
      toggleLanguage,
      setGlobalControlMode,
      togglePumpState,
      togglePondMode,
      addPond,
      updatePond,
      deletePond,
      resolveAlert,
      deleteAlert,
      markAllAlertsAsRead,
      simulateTelemetry,
      resetDemoData
    }}>
      {children}
    </AquaSenseContext.Provider>
  );
};

export const useAquaSense = () => {
  const context = useContext(AquaSenseContext);
  if (!context) throw new Error('useAquaSense must be used within AquaSenseProvider');
  return context;
};
