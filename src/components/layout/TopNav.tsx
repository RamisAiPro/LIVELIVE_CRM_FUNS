import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  Home, ClipboardList, ShoppingCart, CheckSquare, Megaphone,
  Wallet, BarChart3, BookOpen, Bell, HelpCircle,
  ChevronDown
} from 'lucide-react';

const navItems = [
  { label: 'Заказы', path: '/orders', icon: <ClipboardList size={16} />, module: 'orders' },
  {
    label: 'Финансы', path: '/finance', icon: <Wallet size={16} />, module: 'finance',
    children: [
      { label: 'Кассы', path: '/finance/cashboxes', module: 'cashboxes' },
      { label: 'Зарплата', path: '/finance/salary', module: 'salary' },
      { label: 'Транзакции', path: '/finance/transactions', module: 'transactions' },
    ],
  },
  {
    label: 'Аналитика', path: '/analytics', icon: <BarChart3 size={16} />, module: 'analytics',
    children: [
      { label: 'Отчеты', path: '/analytics/reports', module: 'reports' },
      { label: 'Звонки', path: '/analytics/calls', module: 'calls' },
      { label: 'Реклама', path: '/analytics/ads', module: 'ads' },
    ],
  },
  { label: 'Контрагенты', path: '/counterparties', icon: <BookOpen size={16} />, module: 'counterparties' },
];

const rightItems = [
  { label: 'Уведомления', path: '/notifications', icon: <Bell size={16} />, module: 'notifications' },
  { label: 'Помощь', path: '/help', icon: <HelpCircle size={16} />, module: 'help' },
];

export default function TopNav() {
  const { hasModule } = useAuth();
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const isActive = (path: string) => location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

  return (
    <nav className="h-11 border-b bg-card flex items-center px-4 gap-1 shrink-0 overflow-x-auto">
      {/* Logo */}
      <div className="flex items-center gap-1.5 mr-3">
        <div className="w-6 h-6 rounded-full flex items-center justify-center bg-primary">
          <span className="text-[10px] font-bold text-primary-foreground">СС</span>
        </div>
        <span className="font-semibold text-sm text-primary hidden sm:inline">СвояCRM'ка</span>
      </div>

      {navItems.filter(i => hasModule(i.module)).map(item => {
        if (item.children) {
          const active = isActive(item.path);
          return (
            <div
              key={item.path}
              className="relative"
              onMouseEnter={() => setOpenDropdown(item.path)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className={`flex items-center gap-1 px-2 py-1.5 text-xs rounded transition-colors ${active ? 'text-primary font-medium' : 'text-muted-foreground hover:text-foreground'}`}>
                {item.icon}
                <span className="hidden md:inline">{item.label}</span>
                <ChevronDown size={10} />
              </button>
              {openDropdown === item.path && (
                <div className="absolute top-full left-0 mt-0 bg-popover border rounded shadow-lg z-50 min-w-[140px] py-1">
                  {item.children.filter(c => hasModule(c.module)).map(child => (
                    <NavLink
                      key={child.path}
                      to={child.path}
                      onClick={() => setOpenDropdown(null)}
                      className={`block px-3 py-1.5 text-xs hover:bg-muted ${isActive(child.path) ? 'text-primary font-medium' : ''}`}
                    >
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          );
        }
        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={`flex items-center gap-1 px-2 py-1.5 text-xs rounded transition-colors ${isActive(item.path) ? 'text-primary font-medium' : 'text-muted-foreground hover:text-foreground'}`}
          >
            {item.icon}
            <span className="hidden md:inline">{item.label}</span>
          </NavLink>
        );
      })}

      <div className="ml-auto flex items-center gap-1">
        {rightItems.filter(i => hasModule(i.module)).map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={`flex items-center gap-1 px-2 py-1.5 text-xs rounded transition-colors ${isActive(item.path) ? 'text-primary font-medium' : 'text-muted-foreground hover:text-foreground'}`}
          >
            {item.icon}
            <span className="hidden lg:inline">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
