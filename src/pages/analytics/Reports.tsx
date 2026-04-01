import React, { useState, useMemo } from 'react';
import { getOrders, getTransactions } from '@/hooks/useOrdersStore';
import { mockCounterparties, mockUsers, mockAdSources } from '@/data/mock-data';
import { useAuth } from '@/contexts/AuthContext';
import { ORDER_STATUS_LABELS } from '@/types';
import type { OrderStatus } from '@/types';

type ReportTab = 'orders' | 'sales' | 'products' | 'reconciliation' | 'debts' | 'deadlines';

const TABS: { key: ReportTab; label: string }[] = [
  { key: 'orders', label: 'Заказы' },
  { key: 'sales', label: 'Продажи' },
  { key: 'products', label: 'Товары и работы' },
  { key: 'reconciliation', label: 'Акт сверки' },
  { key: 'debts', label: 'Долги' },
  { key: 'deadlines', label: 'Контроль сроков' },
];

export default function Reports() {
  const { currentLocationId } = useAuth();
  const [tab, setTab] = useState<ReportTab>('orders');
  const [dateFrom, setDateFrom] = useState('2026-03-01');
  const [dateTo, setDateTo] = useState('2026-03-21');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterManager, setFilterManager] = useState('');
  const [filterCp, setFilterCp] = useState('');
  const [built, setBuilt] = useState(false);

  const allOrders = getOrders();
  const orders = useMemo(() => {
    let list = currentLocationId === 'all' ? allOrders : allOrders.filter(o => o.location_id === currentLocationId);
    if (dateFrom) list = list.filter(o => o.created_at >= dateFrom);
    if (dateTo) list = list.filter(o => o.created_at <= dateTo + 'T23:59:59Z');
    if (filterStatus) list = list.filter(o => o.status === filterStatus);
    if (filterManager) list = list.filter(o => o.manager_id === filterManager);
    if (filterCp) list = list.filter(o => o.counterparty_id === filterCp);
    return list;
  }, [allOrders, currentLocationId, dateFrom, dateTo, filterStatus, filterManager, filterCp]);

  const totalRevenue = orders.reduce((s, o) => s + o.paid_amount, 0);
  const totalOrders = orders.length;
  const avgCheck = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;
  const readyCount = orders.filter(o => ['callback', 'debt'].includes(o.status)).length;

  const transactions = getTransactions();
  const filteredTx = useMemo(() => {
    let list = transactions;
    if (dateFrom) list = list.filter(t => t.created_at >= dateFrom);
    if (dateTo) list = list.filter(t => t.created_at <= dateTo + 'T23:59:59Z');
    return list;
  }, [transactions, dateFrom, dateTo]);

  const renderOrdersReport = () => (
    <div>
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="card-widget"><div className="text-xs text-muted-foreground">Всего заказов</div><div className="text-2xl font-bold font-mono">{totalOrders}</div></div>
        <div className="card-widget"><div className="text-xs text-muted-foreground">Выручка</div><div className="text-2xl font-bold font-mono text-success">{totalRevenue.toLocaleString('ru-RU')} ₽</div></div>
        <div className="card-widget"><div className="text-xs text-muted-foreground">Средний чек</div><div className="text-2xl font-bold font-mono">{avgCheck.toLocaleString('ru-RU')} ₽</div></div>
        <div className="card-widget"><div className="text-xs text-muted-foreground">Готовых к выдаче</div><div className="text-2xl font-bold font-mono">{readyCount}</div></div>
      </div>
      <div className="border rounded-lg overflow-hidden bg-card">
        <table className="enterprise-table">
          <thead><tr><th>Заказ</th><th>Статус</th><th>Дата</th><th>Контрагент</th><th>Устройство</th><th>Менеджер</th><th className="text-right">Сумма</th><th className="text-right">Оплачено</th></tr></thead>
          <tbody>
            {orders.slice(0, 50).map(o => (
              <tr key={o.id}>
                <td className="text-xs font-mono">{o.order_number}</td>
                <td className="text-xs">{ORDER_STATUS_LABELS[o.status]}</td>
                <td className="text-xs text-muted-foreground">{new Date(o.created_at).toLocaleDateString('ru-RU')}</td>
                <td className="text-xs">{o.counterparty_name}</td>
                <td className="text-xs">{o.device_type}</td>
                <td className="text-xs">{o.manager_name}</td>
                <td className="text-xs font-mono text-right">{o.total_amount > 0 ? o.total_amount.toLocaleString('ru-RU') : '—'}</td>
                <td className="text-xs font-mono text-right">{o.paid_amount > 0 ? o.paid_amount.toLocaleString('ru-RU') : '—'}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="font-medium"><td colSpan={6} className="text-xs">Итого</td><td className="text-xs font-mono text-right">{orders.reduce((s, o) => s + o.total_amount, 0).toLocaleString('ru-RU')} ₽</td><td className="text-xs font-mono text-right">{totalRevenue.toLocaleString('ru-RU')} ₽</td></tr>
          </tfoot>
        </table>
      </div>
    </div>
  );

  const renderSalesReport = () => {
    const salesTx = filteredTx.filter(t => t.article === 'Продажа товара');
    const salesTotal = salesTx.reduce((s, t) => s + t.amount, 0);
    return (
      <div>
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="card-widget"><div className="text-xs text-muted-foreground">Кол-во продаж</div><div className="text-2xl font-bold font-mono">{salesTx.length}</div></div>
          <div className="card-widget"><div className="text-xs text-muted-foreground">Сумма продаж</div><div className="text-2xl font-bold font-mono text-success">{salesTotal.toLocaleString('ru-RU')} ₽</div></div>
          <div className="card-widget"><div className="text-xs text-muted-foreground">Средний чек</div><div className="text-2xl font-bold font-mono">{salesTx.length > 0 ? Math.round(salesTotal / salesTx.length).toLocaleString('ru-RU') : 0} ₽</div></div>
        </div>
        <div className="border rounded-lg overflow-hidden bg-card">
          <table className="enterprise-table">
            <thead><tr><th>Дата</th><th>Сумма</th><th>Контрагент</th><th>Касса</th><th>Ответственный</th></tr></thead>
            <tbody>
              {salesTx.map(t => (
                <tr key={t.id}>
                  <td className="text-xs">{new Date(t.created_at).toLocaleString('ru-RU')}</td>
                  <td className="text-xs font-mono">{t.amount.toLocaleString('ru-RU')} ₽</td>
                  <td className="text-xs">{t.counterparty_name || '—'}</td>
                  <td className="text-xs">{t.cashbox_id}</td>
                  <td className="text-xs">{t.responsible_name}</td>
                </tr>
              ))}
              {salesTx.length === 0 && <tr><td colSpan={5} className="text-center text-xs text-muted-foreground py-6">Нет продаж за период</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderProductsReport = () => {
    const byDevice: Record<string, { count: number; revenue: number }> = {};
    orders.forEach(o => {
      if (!byDevice[o.device_type]) byDevice[o.device_type] = { count: 0, revenue: 0 };
      byDevice[o.device_type].count++;
      byDevice[o.device_type].revenue += o.paid_amount;
    });
    const sorted = Object.entries(byDevice).sort((a, b) => b[1].revenue - a[1].revenue);
    return (
      <div className="border rounded-lg overflow-hidden bg-card">
        <table className="enterprise-table">
          <thead><tr><th>Тип устройства</th><th>Заказов</th><th className="text-right">Выручка</th></tr></thead>
          <tbody>
            {sorted.map(([device, data]) => (
              <tr key={device}>
                <td className="text-xs">{device}</td>
                <td className="text-xs font-mono">{data.count}</td>
                <td className="text-xs font-mono text-right">{data.revenue.toLocaleString('ru-RU')} ₽</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const renderDebtsReport = () => {
    const withDebt = orders.filter(o => o.total_amount > o.paid_amount && o.total_amount > 0);
    return (
      <div className="border rounded-lg overflow-hidden bg-card">
        <table className="enterprise-table">
          <thead><tr><th>Заказ</th><th>Контрагент</th><th className="text-right">Сумма</th><th className="text-right">Оплачено</th><th className="text-right">Долг</th></tr></thead>
          <tbody>
            {withDebt.map(o => (
              <tr key={o.id}>
                <td className="text-xs font-mono">{o.order_number}</td>
                <td className="text-xs">{o.counterparty_name}</td>
                <td className="text-xs font-mono text-right">{o.total_amount.toLocaleString('ru-RU')}</td>
                <td className="text-xs font-mono text-right">{o.paid_amount.toLocaleString('ru-RU')}</td>
                <td className="text-xs font-mono text-right text-destructive">{(o.total_amount - o.paid_amount).toLocaleString('ru-RU')} ₽</td>
              </tr>
            ))}
            {withDebt.length === 0 && <tr><td colSpan={5} className="text-center text-xs text-muted-foreground py-6">Долгов нет</td></tr>}
          </tbody>
          {withDebt.length > 0 && <tfoot><tr className="font-medium"><td colSpan={4} className="text-xs">Итого долг</td><td className="text-xs font-mono text-right text-destructive">{withDebt.reduce((s, o) => s + o.total_amount - o.paid_amount, 0).toLocaleString('ru-RU')} ₽</td></tr></tfoot>}
        </table>
      </div>
    );
  };

  const renderDeadlinesReport = () => {
    const active = orders.filter(o => !['closed', 'refused', 'warehouse'].includes(o.status));
    const overdue = active.filter(o => o.deadline && new Date(o.deadline) < new Date());
    return (
      <div>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="card-widget"><div className="text-xs text-muted-foreground">Активных заказов</div><div className="text-2xl font-bold font-mono">{active.length}</div></div>
          <div className="card-widget"><div className="text-xs text-muted-foreground">Просрочено</div><div className="text-2xl font-bold font-mono text-destructive">{overdue.length}</div></div>
        </div>
        <div className="border rounded-lg overflow-hidden bg-card">
          <table className="enterprise-table">
            <thead><tr><th>Заказ</th><th>Статус</th><th>Контрагент</th><th>Создан</th><th>Дедлайн</th><th>Дней в работе</th></tr></thead>
            <tbody>
              {active.map(o => {
                const days = Math.floor((Date.now() - new Date(o.created_at).getTime()) / 86400000);
                return (
                  <tr key={o.id} className={o.deadline && new Date(o.deadline) < new Date() ? 'bg-destructive/5' : ''}>
                    <td className="text-xs font-mono">{o.order_number}</td>
                    <td className="text-xs">{ORDER_STATUS_LABELS[o.status]}</td>
                    <td className="text-xs">{o.counterparty_name}</td>
                    <td className="text-xs">{new Date(o.created_at).toLocaleDateString('ru-RU')}</td>
                    <td className="text-xs">{o.deadline ? new Date(o.deadline).toLocaleDateString('ru-RU') : '—'}</td>
                    <td className="text-xs font-mono">{days}</td>
                  </tr>
                );
              })}
              {active.length === 0 && <tr><td colSpan={6} className="text-center text-xs text-muted-foreground py-6">Нет активных заказов</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderReconciliation = () => {
    const byCp: Record<string, { name: string; totalAmount: number; totalPaid: number }> = {};
    orders.forEach(o => {
      if (!byCp[o.counterparty_id]) byCp[o.counterparty_id] = { name: o.counterparty_name, totalAmount: 0, totalPaid: 0 };
      byCp[o.counterparty_id].totalAmount += o.total_amount;
      byCp[o.counterparty_id].totalPaid += o.paid_amount;
    });
    const entries = Object.entries(byCp).filter(([, d]) => d.totalAmount > 0).sort((a, b) => b[1].totalAmount - a[1].totalAmount);
    return (
      <div className="border rounded-lg overflow-hidden bg-card">
        <table className="enterprise-table">
          <thead><tr><th>Контрагент</th><th className="text-right">Начислено</th><th className="text-right">Оплачено</th><th className="text-right">Сальдо</th></tr></thead>
          <tbody>
            {entries.map(([id, d]) => (
              <tr key={id}>
                <td className="text-xs">{d.name}</td>
                <td className="text-xs font-mono text-right">{d.totalAmount.toLocaleString('ru-RU')}</td>
                <td className="text-xs font-mono text-right">{d.totalPaid.toLocaleString('ru-RU')}</td>
                <td className="text-xs font-mono text-right">{(d.totalPaid - d.totalAmount).toLocaleString('ru-RU')} ₽</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div>
      <h1 className="page-header mb-2">Отчеты</h1>
      <div className="flex gap-4 border-b mb-4">
        {TABS.map(t => (
          <button key={t.key} onClick={() => { setTab(t.key); setBuilt(false); }} className={`pb-2 text-sm border-b-2 ${tab === t.key ? 'border-primary text-primary font-medium' : 'border-transparent text-muted-foreground hover:text-foreground'}`}>
            {t.label}
          </button>
        ))}
      </div>

      <p className="text-xs text-muted-foreground mb-4">Отчет строится по заказам, находящимся в группе статусов "Выданные". <span className="text-primary cursor-pointer">Подробнее</span></p>

      <div className="space-y-3 mb-6">
        <div className="flex items-center gap-3 flex-wrap">
          <div><label className="text-xs text-muted-foreground mr-2">Показать в интервале</label>
            <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} className="border rounded px-2 py-1 text-sm bg-background" />
            <span className="mx-1">-</span>
            <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} className="border rounded px-2 py-1 text-sm bg-background" />
          </div>
        </div>
        {tab === 'orders' && (
          <div className="flex items-center gap-3 flex-wrap">
            <div><label className="text-xs text-muted-foreground mr-2">Контрагент</label>
              <select value={filterCp} onChange={e => setFilterCp(e.target.value)} className="border rounded px-2 py-1.5 text-sm bg-background">
                <option value="">Выберите контрагента</option>
                {mockCounterparties.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div><label className="text-xs text-muted-foreground mr-2">Менеджеры:</label>
              <select value={filterManager} onChange={e => setFilterManager(e.target.value)} className="border rounded px-2 py-1.5 text-sm bg-background">
                <option value="">Все менеджеры</option>
                {mockUsers.map(u => <option key={u.id} value={u.id}>{u.full_name}</option>)}
              </select>
            </div>
            <div><label className="text-xs text-muted-foreground mr-2">В статусе:</label>
              <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="border rounded px-2 py-1.5 text-sm bg-background">
                <option value="">Все статусы</option>
                {Object.entries(ORDER_STATUS_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
          </div>
        )}
        <button onClick={() => setBuilt(true)} className="btn-create">Построить отчет</button>
      </div>

      {built && tab === 'orders' && renderOrdersReport()}
      {built && tab === 'sales' && renderSalesReport()}
      {built && tab === 'products' && renderProductsReport()}
      {built && tab === 'reconciliation' && renderReconciliation()}
      {built && tab === 'debts' && renderDebtsReport()}
      {built && tab === 'deadlines' && renderDeadlinesReport()}
    </div>
  );
}
