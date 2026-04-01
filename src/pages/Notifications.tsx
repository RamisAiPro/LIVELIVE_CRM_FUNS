import React, { useState, useMemo } from 'react';
import { mockNotifications as initialNotifications } from '@/data/mock-data';
import { getOrders } from '@/hooks/useOrdersStore';
import { Bell, AlertTriangle, CheckCircle, Info, X, Filter, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Notification } from '@/types';

export default function Notifications() {
  const navigate = useNavigate();
  const orders = getOrders();

  // Generate real notifications from orders
  const dynamicNotifications = useMemo((): Notification[] => {
    const notifs: Notification[] = [...initialNotifications];
    // New orders today
    const today = new Date().toDateString();
    orders.filter(o => new Date(o.created_at).toDateString() === today).forEach(o => {
      if (!notifs.find(n => n.title === 'Новый заказ' && n.message.includes(o.order_number))) {
        notifs.push({
          id: `dn-new-${o.id}`, title: 'Новый заказ',
          message: `Создан заказ ${o.order_number} — ${o.device_type} — ${o.counterparty_name}`,
          is_read: false, type: 'info', created_at: o.created_at,
        });
      }
    });
    // Ready orders
    orders.filter(o => ['callback', 'debt'].includes(o.status)).forEach(o => {
      notifs.push({
        id: `dn-ready-${o.id}`, title: 'Заказ отложен',
        message: `Заказ ${o.order_number} ожидает действий`,
        is_read: false, type: 'success', created_at: o.updated_at,
      });
    });
    // Payments
    orders.filter(o => o.paid_amount > 0).slice(0, 3).forEach(o => {
      notifs.push({
        id: `dn-pay-${o.id}`, title: 'Оплата получена',
        message: `Поступила оплата ${o.paid_amount.toLocaleString('ru-RU')} ₽ по заказу ${o.order_number}`,
        is_read: true, type: 'success', created_at: o.updated_at,
      });
    });
    return notifs.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }, [orders]);

  const [notifications, setNotifications] = useState(dynamicNotifications);
  const [typeFilter, setTypeFilter] = useState('');
  const [showRead, setShowRead] = useState(true);

  const filtered = useMemo(() => {
    let list = notifications;
    if (typeFilter) list = list.filter(n => n.type === typeFilter);
    if (!showRead) list = list.filter(n => !n.is_read);
    return list;
  }, [notifications, typeFilter, showRead]);

  const markRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
  };

  const handleClick = (n: Notification) => {
    markRead(n.id);
    if (n.message.includes('СТАБ')) navigate('/orders');
    else if (n.title.includes('задач')) navigate('/tasks');
  };

  const unreadCount = notifications.filter(n => !n.is_read).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="page-header">Уведомления {unreadCount > 0 && <span className="text-sm text-primary">({unreadCount} новых)</span>}</h1>
        <button onClick={markAllRead} className="text-xs text-primary hover:underline">Прочитать все</button>
      </div>

      <div className="filter-bar mb-4">
        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="border rounded px-2 py-1.5 text-sm bg-background">
          <option value="">Все типы</option>
          <option value="info">Информация</option>
          <option value="warning">Предупреждения</option>
          <option value="success">Успех</option>
          <option value="error">Ошибки</option>
        </select>
        <label className="flex items-center gap-1 text-xs">
          <input type="checkbox" checked={showRead} onChange={e => setShowRead(e.target.checked)} className="accent-primary" />
          Показать прочитанные
        </label>
      </div>

      <div className="space-y-2">
        {filtered.map(n => (
          <div
            key={n.id}
            onClick={() => handleClick(n)}
            className={`card-widget flex items-start gap-3 cursor-pointer hover:shadow-sm transition-shadow ${!n.is_read ? 'border-primary/30 bg-primary/[0.02]' : ''}`}
          >
            {n.type === 'warning' && <AlertTriangle size={16} className="text-warning mt-0.5" />}
            {n.type === 'success' && <CheckCircle size={16} className="text-success mt-0.5" />}
            {n.type === 'info' && <Info size={16} className="text-primary mt-0.5" />}
            {n.type === 'error' && <AlertTriangle size={16} className="text-destructive mt-0.5" />}
            <div className="flex-1">
              <div className="text-sm font-medium">{n.title}</div>
              <div className="text-xs text-muted-foreground">{n.message}</div>
              <div className="text-[10px] text-muted-foreground mt-1">{new Date(n.created_at).toLocaleString('ru-RU')}</div>
            </div>
            {!n.is_read && <span className="w-2 h-2 rounded-full bg-primary mt-1 flex-shrink-0" />}
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-8 text-sm text-muted-foreground">Нет уведомлений</div>
        )}
      </div>
    </div>
  );
}
