import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getOrders, getCashboxes, getTransactions } from '@/hooks/useOrdersStore';
import { DollarSign, FileText, ArrowRight, TrendingUp, Clock, AlertTriangle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import type { OrderStatus } from '@/types';

const STATUS_COLUMNS: { status: OrderStatus; label: string; color: string }[] = [
  { status: 'new', label: 'Новые', color: 'bg-primary' },
  { status: 'in_progress', label: 'В работе', color: 'bg-purple-600' },
  { status: 'pending', label: 'Отложенные', color: 'bg-warning' },
  { status: 'ready', label: 'Готовые', color: 'bg-success' },
  { status: 'issued', label: 'Выданные', color: 'bg-muted-foreground' },
];

export default function Dashboard() {
  const { currentLocationId, permissions } = useAuth();
  const navigate = useNavigate();
  const allOrders = getOrders();
  const orders = currentLocationId === 'all' ? allOrders : allOrders.filter(o => o.location_id === currentLocationId);
  const cashboxes = getCashboxes();
  const transactions = getTransactions();

  const today = new Date().toDateString();
  const todayOrders = orders.filter(o => new Date(o.created_at).toDateString() === today);
  const notIssued = orders.filter(o => o.status === 'ready');
  const totalCash = cashboxes.reduce((s, c) => s + c.total, 0);
  const countByStatus = (s: OrderStatus) => orders.filter(o => o.status === s).length;

  // Calculate period revenue
  const thisMonth = new Date();
  const monthStart = new Date(thisMonth.getFullYear(), thisMonth.getMonth(), 1).toISOString();
  const monthRevenue = transactions
    .filter(t => t.type === 'income' && t.created_at >= monthStart)
    .reduce((s, t) => s + t.amount, 0);

  // Overdue orders
  const overdueOrders = orders.filter(o => 
    o.deadline && new Date(o.deadline) < new Date() && 
    !['closed', 'issued', 'refused', 'cancelled'].includes(o.status)
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <Link to="/orders" className="text-primary text-sm font-medium">Мои</Link>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <span className="font-medium text-foreground">Компания</span>
          <span className="text-muted-foreground">Локации ▾</span>
        </div>
      </div>

      <div className="mb-6">
        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Заказов сегодня</div>
        <div className="text-3xl font-bold text-foreground">{todayOrders.length}</div>
      </div>

      <div className="grid grid-cols-5 gap-3 mb-6">
        {STATUS_COLUMNS.map(col => {
          const count = countByStatus(col.status);
          return (
            <div
              key={col.status}
              onClick={() => navigate(`/orders?status=${col.status}`)}
              className="card-widget hover:shadow-sm transition-shadow cursor-pointer"
            >
              <div className={`h-1 ${col.color} rounded-full mb-3`} />
              <div className="font-semibold text-sm text-foreground">{col.label}</div>
              <div className="text-2xl font-bold text-foreground mt-1">{count}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div
          onClick={() => navigate('/orders?status=ready')}
          className="card-widget cursor-pointer hover:shadow-sm transition-shadow"
        >
          <div className="text-3xl font-bold text-foreground">{notIssued.length}</div>
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Не выдано</div>
        </div>
        {overdueOrders.length > 0 && (
          <div
            onClick={() => navigate('/orders')}
            className="card-widget cursor-pointer hover:shadow-sm transition-shadow border-destructive/30"
          >
            <div className="flex items-center gap-2">
              <AlertTriangle size={16} className="text-destructive" />
              <div className="text-xl font-bold text-destructive">{overdueOrders.length}</div>
            </div>
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Просрочено</div>
          </div>
        )}
      </div>

      {permissions.can_view_finance && (
        <div className="grid grid-cols-2 gap-4">
          <div className="card-widget flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
              <DollarSign size={20} className="text-success" />
            </div>
            <div>
              <div className="text-xl font-bold font-mono">{totalCash.toLocaleString('ru-RU', { minimumFractionDigits: 2 })} руб.</div>
              <Link to="/finance/cashboxes" className="text-xs text-primary hover:underline">Деньги в кассе</Link>
            </div>
          </div>
          <div className="card-widget flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
              <TrendingUp size={20} className="text-muted-foreground" />
            </div>
            <div>
              <div className="text-xl font-bold font-mono">{monthRevenue.toLocaleString('ru-RU', { minimumFractionDigits: 2 })} руб.</div>
              <Link to="/analytics/reports" className="text-xs text-primary hover:underline">За текущий период</Link>
            </div>
            <Link to="/analytics/reports" className="btn-create text-xs ml-auto">Посмотреть</Link>
          </div>
        </div>
      )}
    </div>
  );
}
