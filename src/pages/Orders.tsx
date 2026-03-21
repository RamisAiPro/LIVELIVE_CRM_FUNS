import React, { useState, useMemo } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import StatusBadge from '@/components/common/StatusBadge';
import OrderCardDrawer from '@/components/orders/OrderCardDrawer';
import CreateOrderDialog from '@/components/orders/CreateOrderDialog';
import type { OrderStatus } from '@/types';
import { Plus, Search, Filter, Settings2, X } from 'lucide-react';
import { getOrders, addOrder } from '@/hooks/useOrdersStore';
import { useForceUpdate } from '@/hooks/useForceUpdate';
import { mockUsers, mockDeviceTypes, mockAdSources } from '@/data/mock-data';

const STATUS_TABS: { key: string; label: string; statusFilter?: OrderStatus | OrderStatus[] }[] = [
  { key: 'all', label: 'Все заказы' },
  { key: 'in_progress', label: 'В работе', statusFilter: 'in_progress' },
  { key: 'ready', label: 'Готовые', statusFilter: 'ready' },
  { key: 'issued', label: 'Выданные', statusFilter: ['issued', 'closed'] },
];

export default function Orders() {
  const { currentLocationId, permissions, currentUser } = useAuth();
  const forceUpdate = useForceUpdate();
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [filterManager, setFilterManager] = useState('');
  const [filterDeviceType, setFilterDeviceType] = useState('');
  const [sortCol, setSortCol] = useState<string>('created_at');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const orders = getOrders();

  const filtered = useMemo(() => {
    let list = currentLocationId === 'all' ? orders : orders.filter(o => o.location_id === currentLocationId);
    if (activeTab !== 'all') {
      const tab = STATUS_TABS.find(t => t.key === activeTab);
      if (tab?.statusFilter) {
        const sf = Array.isArray(tab.statusFilter) ? tab.statusFilter : [tab.statusFilter];
        list = list.filter(o => sf.includes(o.status));
      }
    }
    if (filterManager) list = list.filter(o => o.manager_id === filterManager);
    if (filterDeviceType) list = list.filter(o => o.device_type === filterDeviceType);
    if (search) {
      const s = search.toLowerCase();
      list = list.filter(o =>
        o.order_number.toLowerCase().includes(s) ||
        o.counterparty_name.toLowerCase().includes(s) ||
        o.counterparty_phone.includes(s) ||
        o.device_type.toLowerCase().includes(s) ||
        o.failure_description.toLowerCase().includes(s)
      );
    }
    list.sort((a, b) => {
      let av: any, bv: any;
      if (sortCol === 'created_at') { av = a.created_at; bv = b.created_at; }
      else if (sortCol === 'order_number') { av = a.order_number; bv = b.order_number; }
      else if (sortCol === 'total_amount') { av = a.total_amount; bv = b.total_amount; }
      else if (sortCol === 'status') { av = a.status; bv = b.status; }
      else { av = a.created_at; bv = b.created_at; }
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return list;
  }, [currentLocationId, activeTab, search, orders, filterManager, filterDeviceType, sortCol, sortDir]);

  const statusCounts = useMemo(() => {
    const all = currentLocationId === 'all' ? orders : orders.filter(o => o.location_id === currentLocationId);
    const counts: Record<string, number> = { all: all.length };
    for (const o of all) counts[o.status] = (counts[o.status] || 0) + 1;
    counts['issued_tab'] = (counts['issued'] || 0) + (counts['closed'] || 0);
    return counts;
  }, [currentLocationId, orders]);

  const toggleSort = (col: string) => {
    if (sortCol === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortCol(col); setSortDir('desc'); }
  };

  const handleCreateOrder = (data: any) => {
    addOrder({ ...data, location_id: currentLocationId === 'all' ? 'loc-1' : currentLocationId, manager_id: currentUser.id, manager_name: currentUser.full_name });
    setShowCreate(false);
    forceUpdate();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="page-header">Заказы</h1>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground font-mono">{filtered.length}</span>
          <Settings2 size={16} className="text-muted-foreground cursor-pointer" />
        </div>
      </div>

      <div className="filter-bar mb-4">
        {permissions.can_create_orders && (
          <button onClick={() => setShowCreate(true)} className="btn-create"><Plus size={16} /> Создать</button>
        )}
        <div className="flex items-center gap-1 border rounded-md px-2 py-1 bg-card">
          <Search size={14} className="text-muted-foreground" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Поиск..." className="search-input border-0 p-0" />
        </div>
        {STATUS_TABS.map(tab => {
          const count = tab.key === 'all' ? statusCounts.all : tab.key === 'issued' ? statusCounts.issued_tab : statusCounts[tab.key];
          return (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)} className={`text-sm px-2 py-1 ${activeTab === tab.key ? 'tab-active' : 'tab-inactive'}`}>
              {tab.label} {count !== undefined && count > 0 && <span className="ml-1 text-xs">{count}</span>}
            </button>
          );
        })}
        <button onClick={() => setShowFilters(!showFilters)} className={`flex items-center gap-1 text-sm ${showFilters ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
          <Filter size={14} /> Фильтры
        </button>
      </div>

      {showFilters && (
        <div className="filter-bar mb-3 p-3 border rounded-lg bg-card">
          <select value={filterManager} onChange={e => setFilterManager(e.target.value)} className="border rounded px-2 py-1.5 text-sm bg-background">
            <option value="">Менеджер</option>
            {mockUsers.map(u => <option key={u.id} value={u.id}>{u.full_name}</option>)}
          </select>
          <select value={filterDeviceType} onChange={e => setFilterDeviceType(e.target.value)} className="border rounded px-2 py-1.5 text-sm bg-background">
            <option value="">Устройство</option>
            {mockDeviceTypes.map(dt => <option key={dt.id} value={dt.name}>{dt.name}</option>)}
          </select>
          <button onClick={() => { setFilterManager(''); setFilterDeviceType(''); }} className="text-xs text-destructive hover:underline">Сбросить</button>
        </div>
      )}

      <div className="border rounded-lg overflow-hidden bg-card">
        <div className="overflow-x-auto">
          <table className="enterprise-table">
            <thead>
              <tr>
                <th className="cursor-pointer" onClick={() => toggleSort('order_number')}>Заказ {sortCol === 'order_number' ? (sortDir === 'asc' ? '↑' : '↓') : ''}</th>
                <th className="cursor-pointer" onClick={() => toggleSort('status')}>Статус {sortCol === 'status' ? (sortDir === 'asc' ? '↑' : '↓') : '▽'}</th>
                <th className="cursor-pointer" onClick={() => toggleSort('created_at')}>Крайний с... {sortCol === 'created_at' ? (sortDir === 'asc' ? '↑' : '↓') : ''}</th>
                <th>Менеджер</th>
                <th>Тип заказа</th>
                <th>Устройство</th>
                <th>Неисправность</th>
                <th>Контрагент</th>
                <th className="cursor-pointer text-right" onClick={() => toggleSort('total_amount')}>Сумма {sortCol === 'total_amount' ? (sortDir === 'asc' ? '↑' : '↓') : ''}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(order => (
                <tr key={order.id} className="cursor-pointer" onClick={() => setSelectedOrderId(order.id)}>
                  <td><div className="font-mono text-xs font-medium">{order.order_number}</div></td>
                  <td><StatusBadge status={order.status} /></td>
                  <td className="text-xs text-muted-foreground whitespace-nowrap">
                    {new Date(order.created_at).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' })} - {new Date(order.created_at).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
                  </td>
                  <td className="text-xs">{order.manager_name}</td>
                  <td className="text-xs">{order.order_type}</td>
                  <td className="text-xs">{order.device_type}</td>
                  <td className="text-xs max-w-[200px] truncate">{order.failure_description}</td>
                  <td>
                    <div className="text-xs text-primary">{order.counterparty_name}</div>
                    <div className="text-[10px] text-muted-foreground">{order.counterparty_phone}</div>
                  </td>
                  <td className="text-xs font-mono text-right">{order.total_amount > 0 ? order.total_amount.toLocaleString('ru-RU') : ''}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={9} className="text-center text-sm text-muted-foreground py-8">Заказов не найдено</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
        <span>Всего заказов: {statusCounts.all || 0}</span>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary inline-block" /> Новые {statusCounts['new'] || 0}</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-600 inline-block" /> В работе {statusCounts['in_progress'] || 0}</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-warning inline-block" /> Отложенные {statusCounts['pending'] || 0}</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-success inline-block" /> Готовые {statusCounts['ready'] || 0}</span>
        </div>
      </div>

      {selectedOrderId && (
        <OrderCardDrawer orderId={selectedOrderId} onClose={() => { setSelectedOrderId(null); forceUpdate(); }} onUpdate={forceUpdate} />
      )}
      {showCreate && <CreateOrderDialog onClose={() => setShowCreate(false)} onCreate={handleCreateOrder} />}
    </div>
  );
}
