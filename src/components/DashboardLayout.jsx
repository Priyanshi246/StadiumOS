import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Sidebar from './Sidebar.jsx';
import Topbar from './Topbar.jsx';
import StadiumGPT from './StadiumGPT.jsx';
import CommandPalette from './CommandPalette.jsx';
import NotificationDrawer from './NotificationDrawer.jsx';
import { PageTransition } from './ui.jsx';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <PageTransition key={pathname}>
              <div className="mx-auto max-w-[1600px] p-4 lg:p-6">
                <Outlet />
              </div>
            </PageTransition>
          </AnimatePresence>
        </main>
      </div>
      <StadiumGPT />
      <CommandPalette />
      <NotificationDrawer />
    </div>
  );
}
