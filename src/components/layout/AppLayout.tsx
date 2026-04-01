import React from 'react';
import { Outlet } from 'react-router-dom';
import AppSidebar from './AppSidebar';
import AppHeader from './AppHeader';
import TopNav from './TopNav';
import { useUIPreferences } from '@/contexts/UIPreferencesContext';

export default function AppLayout() {
  const { menuLayout } = useUIPreferences();

  if (menuLayout === 'top') {
    return (
      <div className="flex flex-col h-screen overflow-hidden">
        <AppHeader />
        <TopNav />
        <main className="flex-1 overflow-auto p-4">
          <Outlet />
        </main>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <div className="hidden md:block">
        <AppSidebar />
      </div>
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <AppHeader />
        {/* Mobile bottom nav */}
        <main className="flex-1 overflow-auto p-2 md:p-4">
          <Outlet />
        </main>
        <MobileBottomNav />
      </div>
    </div>
  );
}

function MobileBottomNav() {
  return (
    <nav className="md:hidden flex items-center justify-around border-t bg-card py-1.5 shrink-0">
      <MobLink to="/orders" label="Заказы" />
      <MobLink to="/counterparties" label="Контрагенты" />
      <MobLink to="/notifications" label="Ещё" />
    </nav>
  );
}

import { NavLink, useLocation } from 'react-router-dom';
import { ClipboardList, BookOpen, MoreHorizontal } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  '/orders': <ClipboardList size={18} />,
  '/counterparties': <BookOpen size={18} />,
  '/notifications': <MoreHorizontal size={18} />,
};

function MobLink({ to, label }: { to: string; label: string }) {
  const location = useLocation();
  const active = location.pathname === to;
  return (
    <NavLink to={to} className={`flex flex-col items-center gap-0.5 text-[10px] ${active ? 'text-primary' : 'text-muted-foreground'}`}>
      {iconMap[to]}
      {label}
    </NavLink>
  );
}
