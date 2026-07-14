import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import * as mock from '../data/mockData.js';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [gates, setGates] = useState(mock.gates);
  const [incidents, setIncidents] = useState(mock.incidents);
  const [volunteers, setVolunteers] = useState(mock.volunteers);
  const [notifications, setNotifications] = useState(mock.notifications);
  const [kpis, setKpis] = useState(mock.kpis);
  const [commandOpen, setCommandOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [gptOpen, setGptOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  const [user] = useState({
    name: 'Alex Morgan',
    role: 'Operations Commander',
    avatar: 'https://i.pravatar.cc/80?img=12',
    email: 'alex.morgan@stadiumos.ai',
  });

  // Simulate live data updates every 8s
  useEffect(() => {
    const interval = setInterval(() => {
      setGates((prev) =>
        prev.map((g) => {
          const density = Math.max(20, Math.min(99, g.density + Math.round((Math.random() - 0.5) * 8)));
          const queue = Math.max(0, Math.min(30, g.queue + Math.round((Math.random() - 0.5) * 4)));
          let risk = 'low';
          if (density > 85 || queue > 20) risk = 'high';
          else if (density > 65 || queue > 12) risk = 'medium';
          return { ...g, density, queue, risk, flow: Math.max(50, g.flow + Math.round((Math.random() - 0.5) * 100)) };
        })
      );
      setKpis((prev) => ({
        ...prev,
        currentAttendance: Math.min(82500, prev.currentAttendance + Math.round(Math.random() * 120)),
        crowdDensity: Math.max(40, Math.min(95, prev.crowdDensity + Math.round((Math.random() - 0.5) * 4))),
        avgQueueTime: Math.max(3, Math.min(25, prev.avgQueueTime + Math.round((Math.random() - 0.5) * 2))),
      }));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const value = useMemo(
    () => ({
      gates, setGates,
      incidents, setIncidents,
      volunteers, setVolunteers,
      notifications, setNotifications,
      kpis, setKpis,
      commandOpen, setCommandOpen,
      notifOpen, setNotifOpen,
      gptOpen, setGptOpen,
      theme, setTheme,
      user,
      mock,
    }),
    [gates, incidents, volunteers, notifications, kpis, commandOpen, notifOpen, gptOpen, theme, user]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
