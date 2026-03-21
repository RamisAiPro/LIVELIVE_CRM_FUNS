import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  Home, ClipboardList, ShoppingCart, CheckSquare, Megaphone,
  DollarSign, BarChart3, BookOpen, Bell, HelpCircle, User,
  ChevronDown, ChevronRight, Wallet, CreditCard, Receipt
} from 'lucide-react';

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  module: string;
  children?: { label: string; path: string; module: string }[];
}

const navItems: NavItem[] = [
  { label: 'Главная', path: '/', icon: <Home size={18} />, module: 'dashboard' },
  { label: 'Заказы', path: '/orders', icon: <ClipboardList size={18} />, module: 'orders' },
  { label: 'Продажи', path: '/sales', icon: <ShoppingCart size={18} />, module: 'sales' },
  { label: 'Задачи', path: '/tasks', icon: <CheckSquare size={18} />, module: 'tasks' },
  { label: 'Объявления', path: '/announcements', icon: <Megaphone size={18} />, module: 'announcements' },
  {
    label: 'Финансы', path: '/finance', icon: <DollarSign size={18} />, module: 'finance',
    children: [
      { label: 'Кассы', path: '/finance/cashboxes', module: 'cashboxes' },
      { label: 'Зарплата', path: '/finance/salary', module: 'salary' },
      { label: 'Транзакции', path: '/finance/transactions', module: 'transactions' },
    ],
  },
  {
    label: 'Аналитика', path: '/analytics', icon: <BarChart3 size={18} />, module: 'analytics',
    children: [
      { label: 'Отчеты', path: '/analytics/reports', module: 'reports' },
      { label: 'Звонки', path: '/analytics/calls', module: 'calls' },
      { label: 'Реклама', path: '/analytics/ads', module: 'ads' },
    ],
  },
  { label: 'Справочники', path: '/counterparties', icon: <BookOpen size={18} />, module: 'counterparties' },
];

const bottomItems: NavItem[] = [
  { label: 'Уведомления', path: '/notifications', icon: <Bell size={18} />, module: 'notifications' },
  { label: 'Помощь', path: '/help', icon: <HelpCircle size={18} />, module: 'help' },
];

export default function AppSidebar() {
  const { currentUser, hasModule } = useAuth();
  const location = useLocation();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ '/finance': false, '/analytics': false });

  const isActive = (path: string) => location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

  const toggleExpand = (path: string) => {
    setExpanded(prev => ({ ...prev, [path]: !prev[path] }));
  };

  const renderItem = (item: NavItem) => {
    if (!hasModule(item.module)) return null;
    const active = isActive(item.path);
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expanded[item.path] || location.pathname.startsWith(item.path);

    return (
      <div key={item.path}>
        {hasChildren ? (
          <button
            onClick={() => toggleExpand(item.path)}
            className={`sidebar-item w-full ${active ? 'active' : ''}`}
          >
            {item.icon}
            <span className="flex-1 text-left">{item.label}</span>
            {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </button>
        ) : (
          <NavLink to={item.path} className={`sidebar-item ${active ? 'active' : ''}`}>
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        )}
        {hasChildren && isExpanded && (
          <div className="ml-7 mt-0.5 space-y-0.5">
            {item.children!.filter(c => hasModule(c.module)).map(child => (
              <NavLink
                key={child.path}
                to={child.path}
                className={`sidebar-item text-xs ${isActive(child.path) ? 'active' : ''}`}
              >
                {child.label}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <aside className="w-[200px] min-w-[200px] h-screen flex flex-col" style={{ background: 'hsl(var(--sidebar-background))' }}>
      <div className="px-4 py-4 flex items-center gap-2">
        <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: 'hsl(var(--sidebar-primary))' }}>
          <span className="text-xs font-bold" style={{ color: 'hsl(var(--sidebar-primary-foreground))' }}>LS</span>
        </div>
        <span className="font-semibold text-sm" style={{ color: 'hsl(var(--sidebar-primary))' }}>LiveSklad</span>
      </div>

      <nav className="flex-1 px-2 space-y-0.5 overflow-y-auto">
        {navItems.map(renderItem)}
      </nav>

      <div className="px-2 pb-2 space-y-0.5 border-t" style={{ borderColor: 'hsl(var(--sidebar-border))' }}>
        {bottomItems.map(renderItem)}
        <div className="sidebar-item cursor-default">
          <User size={18} />
          <span className="text-xs truncate">{currentUser.full_name}</span>
        </div>
      </div>
    </aside>
  );
}
