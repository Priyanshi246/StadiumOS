import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext.jsx';
import DashboardLayout from './components/DashboardLayout.jsx';
import Landing from './pages/Landing.jsx';
import Dashboard from './pages/Dashboard.jsx';
import CrowdIntelligence from './pages/CrowdIntelligence.jsx';
import IndoorNavigation from './pages/IndoorNavigation.jsx';
import OperationsCenter from './pages/OperationsCenter.jsx';
import EmergencyCenter from './pages/EmergencyCenter.jsx';
import VolunteerPortal from './pages/VolunteerPortal.jsx';
import Translation from './pages/Translation.jsx';
import Analytics from './pages/Analytics.jsx';
import Notifications from './pages/Notifications.jsx';
import Settings from './pages/Settings.jsx';
import FanPortal from './pages/FanPortal.jsx';
import SecurityPortal from './pages/SecurityPortal.jsx';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/operations" element={<OperationsCenter />} />
            <Route path="/crowd" element={<CrowdIntelligence />} />
            <Route path="/navigation" element={<IndoorNavigation />} />
            <Route path="/emergency" element={<EmergencyCenter />} />
            <Route path="/volunteers" element={<VolunteerPortal />} />
            <Route path="/translation" element={<Translation />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/fan" element={<FanPortal />} />
            <Route path="/security" element={<SecurityPortal />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
