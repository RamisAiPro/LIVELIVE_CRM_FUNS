import React, { useState, useMemo } from 'react';
import { mockAdSources } from '@/data/mock-data';
import { getOrders } from '@/hooks/useOrdersStore';
import { useAuth } from '@/contexts/AuthContext';

type DateMode = 'created' | 'issued';
type SourceMode = 'document' | 'counterparty';

export default function Ads() {
  const { currentLocationId } = useAuth();
  const [dateFrom, setDateFrom] = useState('2026-01-01');
  const [dateTo, setDateTo] = useState('2026-12-31');
  const [dateMode, setDateMode] = useState<DateMode>('created');
  const [sourceMode, setSourceMode] = useState<SourceMode>('document');
  const [includeSales, setIncludeSales] = useState(true);
  const [includeOrders, setIncludeOrders] = useState(true);
  const [built, setBuilt] = useState(false);

  const allOrders = getOrders();

  const report = useMemo(() => {
    if (!built) return [];
    let orders = currentLocationId === 'all' ? allOrders : allOrders.filter(o => o.location_id === currentLocationId);
    if (dateFrom) orders = orders.filter(o => o.created_at >= dateFrom);
    if (dateTo) orders = orders.filter(o => o.created_at <= dateTo + 'T23:59:59Z');

    const bySource: Record<string, { count: number; revenue: number; profit: number }> = {};
    const total = orders.length;
    orders.forEach(o => {
      const src = o.ad_source || 'Не указан';
      if (!bySource[src]) bySource[src] = { count: 0, revenue: 0, profit: 0 };
      bySource[src].count++;
      bySource[src].revenue += o.paid_amount;
      bySource[src].profit += o.paid_amount * 0.6;
    });

    return Object.entries(bySource)
      .map(([name, data]) => ({
        name,
        count: data.count,
        percent: total > 0 ? Math.round((data.count / total) * 100) : 0,
        revenue: data.revenue,
        profit: Math.round(data.profit),
      }))
      .sort((a, b) => b.count - a.count);
  }, [built, allOrders, currentLocationId, dateFrom, dateTo]);

  return (
    <div>
      <h1 className="page-header mb-2">Реклама</h1>
      <div className="flex gap-4 border-b mb-4">
        <button className="pb-2 text-sm border-b-2 border-primary text-primary font-medium">Отчет</button>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center gap-3 flex-wrap">
          <label className="text-xs text-muted-foreground">Показать в интервале</label>
          <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} className="border rounded px-2 py-1 text-sm bg-background" />
          <span className="text-xs">-</span>
          <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} className="border rounded px-2 py-1 text-sm bg-background" />
          <span className="text-xs text-muted-foreground">по дате</span>
          <div className="flex">
            <button onClick={() => setDateMode('created')} className={`px-3 py-1 text-xs rounded-l border ${dateMode === 'created' ? 'bg-primary text-primary-foreground' : 'bg-background hover:bg-muted'}`}>создания</button>
            <button onClick={() => setDateMode('issued')} className={`px-3 py-1 text-xs rounded-r border-t border-r border-b ${dateMode === 'issued' ? 'bg-primary text-primary-foreground' : 'bg-background hover:bg-muted'}`}>выдачи</button>
          </div>
          <select className="border rounded px-2 py-1.5 text-sm bg-background">
            <option>Все локации</option>
          </select>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-xs text-muted-foreground">Учитывать источник рекламы из:</span>
          <div className="flex">
            <button onClick={() => setSourceMode('document')} className={`px-3 py-1 text-xs rounded-l border ${sourceMode === 'document' ? 'bg-primary text-primary-foreground' : 'bg-background hover:bg-muted'}`}>документа</button>
            <button onClick={() => setSourceMode('counterparty')} className={`px-3 py-1 text-xs rounded-r border-t border-r border-b ${sourceMode === 'counterparty' ? 'bg-primary text-primary-foreground' : 'bg-background hover:bg-muted'}`}>контрагента</button>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground">Учитывать документы:</span>
          <label className="flex items-center gap-1 text-xs"><input type="checkbox" checked={includeSales} onChange={e => setIncludeSales(e.target.checked)} className="accent-primary" /> продажи</label>
          <label className="flex items-center gap-1 text-xs"><input type="checkbox" checked={includeOrders} onChange={e => setIncludeOrders(e.target.checked)} className="accent-primary" /> заказы</label>
          <span className="text-primary text-xs cursor-pointer hover:underline">все статусы</span>
        </div>
        <button onClick={() => setBuilt(true)} className="btn-create">Построить отчет</button>
      </div>

      {built && (
        <div className="border rounded-lg overflow-hidden bg-card">
          <table className="enterprise-table">
            <thead>
              <tr>
                <th></th>
                <th>Название</th>
                <th>Кол-во ↓</th>
                <th>Процент</th>
                <th>Реализация</th>
                <th>Валовая прибыль</th>
              </tr>
            </thead>
            <tbody>
              {report.map((r, i) => (
                <tr key={r.name}>
                  <td className="text-xs text-muted-foreground">{i + 1}</td>
                  <td className="text-xs font-medium">{r.name}</td>
                  <td className="text-xs font-mono">{r.count}</td>
                  <td className="text-xs font-mono">{r.percent}%</td>
                  <td className="text-xs font-mono">{r.revenue.toLocaleString('ru-RU')} ₽</td>
                  <td className="text-xs font-mono text-success">{r.profit.toLocaleString('ru-RU')} ₽</td>
                </tr>
              ))}
              {report.length === 0 && <tr><td colSpan={6} className="text-center text-xs text-muted-foreground py-6">Нет данных</td></tr>}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
