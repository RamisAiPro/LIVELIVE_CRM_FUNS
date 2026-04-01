import React, { useState, useMemo } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import StatusBadge from '@/components/common/StatusBadge';
import OrderCardDrawer from '@/components/orders/OrderCardDrawer';
import CreateOrderDialog from '@/components/orders/CreateOrderDialog';
import type { OrderStatus } from '@/types';
import { ORDER_STATUS_LABELS, ORDER_STATUS_GROUPS } from '@/types';
import { Plus, Search, Filter, Settings2, Camera } from 'lucide-react';
import { getOrders, addOrder, updateOrderStatus, deleteOrder } from '@/hooks/useOrdersStore';
import { useForceUpdate } from '@/hooks/useForceUpdate';
import { mockUsers, mockDeviceTypes, mockAdSources } from '@/data/mock-data';
import { toast } from 'sonner';

const NEW_STATUSES: OrderStatus[] = ['service_center_new', 'in_transit'];
const WORK_STATUSES: OrderStatus[] = ['in_progress', 'out_for_parts', 'in_progress_sd', 'service_center_work', 'waiting_parts'];
const POSTPONED_STATUSES: OrderStatus[] = ['callback', 'debt'];
const DONE_STATUSES: OrderStatus[] = ['closed', 'refused', 'warehouse'];

const STATUS_TABS: { key: string; label: string; statusFilter?: OrderStatus[] }[] = [
  { key: 'all', label: 'Все заказы' },
  { key: 'in_progress', label: 'В работе', statusFilter: WORK_STATUSES },
  { key: 'postponed', label: 'Отложенные', statusFilter: POSTPONED_STATUSES },
  { key: 'done', label: 'Выданные', statusFilter: DONE_STATUSES },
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
  const [statusDropdownId, setStatusDropdownId] = useState<string | null>(null);

  const orders = getOrders();

  const filtered = useMemo(() => {
    let list = currentLocationId === 'all' ? orders : orders.filter(o => o.location_id === currentLocationId);
    if (activeTab !== 'all') {
      const tab = STATUS_TABS.find(t => t.key === activeTab);
      if (tab?.statusFilter) {
        list = list.filter(o => tab.statusFilter!.includes(o.status));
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
    counts['in_progress_tab'] = WORK_STATUSES.reduce((s, st) => s + (counts[st] || 0), 0);
    counts['postponed'] = POSTPONED_STATUSES.reduce((s, st) => s + (counts[st] || 0), 0);
    counts['done'] = DONE_STATUSES.reduce((s, st) => s + (counts[st] || 0), 0);
    counts['new_tab'] = NEW_STATUSES.reduce((s, st) => s + (counts[st] || 0), 0);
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

  const handleInlineStatusChange = (e: React.MouseEvent, orderId: string, newStatus: OrderStatus) => {
    e.stopPropagation();
    updateOrderStatus(orderId, newStatus, currentUser.full_name);
    setStatusDropdownId(null);
    forceUpdate();
    toast.success(`Статус изменён на "${ORDER_STATUS_LABELS[newStatus]}"`);
  };

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: '2-digit' }) + ' ' + d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  };

  const buildAddress = (o: typeof orders[0]) => {
    const parts = [o.city, o.street, o.house].filter(Boolean);
    if (o.counterparty_address && parts.length === 0) return o.counterparty_address;
    return parts.join(', ') || '';
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="page-header">Заказы</h1>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground font-mono">Показано записей {filtered.length} из {statusCounts.all || 0}</span>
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
          const count = tab.key === 'all' ? statusCounts.all : tab.key === 'in_progress' ? statusCounts.in_progress_tab : statusCounts[tab.key];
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
                <th className="cursor-pointer" onClick={() => toggleSort('order_number')}>ID {sortCol === 'order_number' ? (sortDir === 'asc' ? '↑' : '↓') : ''}</th>
                <th className="cursor-pointer" onClick={() => toggleSort('created_at')}>Время заявки {sortCol === 'created_at' ? (sortDir === 'asc' ? '↑' : '↓') : ''}</th>
                <th>Тип</th>
                <th className="cursor-pointer" onClick={() => toggleSort('status')}>Статус {sortCol === 'status' ? (sortDir === 'asc' ? '↑' : '↓') : ''}</th>
                <th>Имя клиента</th>
                <th>Источник</th>
                <th>Адрес</th>
                <th>Мастер</th>
                <th>Фото</th>
                <th className="cursor-pointer" onClick={() => toggleSort('created_at')}>Создано (лок)</th>
                <th>Закрыто (лок)</th>
                <th className="cursor-pointer text-right" onClick={() => toggleSort('total_amount')}>Сумма {sortCol === 'total_amount' ? (sortDir === 'asc' ? '↑' : '↓') : ''}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(order => (
                <tr key={order.id} className="cursor-pointer" onClick={() => setSelectedOrderId(order.id)}>
                  <td><div className="font-mono text-xs font-medium">{order.order_number}</div></td>
                  <td className="text-xs text-muted-foreground whitespace-nowrap">{formatDate(order.created_at)}</td>
                  <td className="text-xs">{order.order_type}</td>
                  <td className="relative">
                    <div
                      className="cursor-pointer"
                      onClick={(e) => { e.stopPropagation(); setStatusDropdownId(statusDropdownId === order.id ? null : order.id); }}
                    >
                      <StatusBadge status={order.status} />
                    </div>
                    {statusDropdownId === order.id && (
                      <div className="absolute top-full left-0 mt-1 bg-popover border rounded-lg shadow-lg z-30 py-2 min-w-[200px] max-h-[400px] overflow-y-auto">
                        {ORDER_STATUS_GROUPS.map(group => (
                          <div key={group.label}>
                            <div className="px-3 py-1 text-[10px] font-semibold text-muted-foreground tracking-wider uppercase">{group.label}</div>
                            {group.statuses.map(s => (
                              <button
                                key={s}
                                onClick={(e) => handleInlineStatusChange(e, order.id, s)}
                                className={`w-full text-left px-3 py-1.5 text-xs hover:bg-muted flex items-center gap-2 ${order.status === s ? 'bg-muted font-semibold' : ''}`}
                              >
                                <StatusBadge status={s} className="text-[10px]" />
                              </button>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </td>
                  <td className="text-xs">{order.counterparty_name}</td>
                  <td className="text-xs text-muted-foreground">{order.ad_source || '—'}</td>
                  <td className="text-xs max-w-[180px] truncate">{buildAddress(order) || '—'}</td>
                  <td className="text-xs">{order.engineer_name || '—'}</td>
                  <td className="text-center">
                    {order.photos && order.photos.length > 0
                      ? <Camera size={14} className="text-primary mx-auto" />
                      : <span className="text-muted-foreground text-xs">—</span>
                    }
                  </td>
                  <td className="text-xs text-muted-foreground whitespace-nowrap">{formatDate(order.created_at)}</td>
                  <td className="text-xs text-muted-foreground whitespace-nowrap">{order.issued_at ? formatDate(order.issued_at) : '—'}</td>
                  <td className="text-xs font-mono text-right">{order.total_amount > 0 ? `${order.total_amount.toLocaleString('ru-RU')} ₽` : ''}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={12} className="text-center text-sm text-muted-foreground py-8">Заказов не найдено</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
        <span>Всего заказов: {statusCounts.all || 0}</span>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full inline-block" style={{ background: 'hsl(340 65% 47%)' }} /> Новые {statusCounts['new_tab'] || 0}</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full inline-block" style={{ background: 'hsl(262 50% 50%)' }} /> В работе {statusCounts['in_progress_tab'] || 0}</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full inline-block" style={{ background: 'hsl(0 0% 35%)' }} /> Отложенные {statusCounts['postponed'] || 0}</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full inline-block" style={{ background: 'hsl(174 50% 35%)' }} /> Выданные {statusCounts['done'] || 0}</span>
        </div>
      </div>

      {selectedOrderId && (
        <OrderCardDrawer orderId={selectedOrderId} onClose={() => { setSelectedOrderId(null); forceUpdate(); }} onUpdate={forceUpdate} />
      )}
      {showCreate && <CreateOrderDialog onClose={() => setShowCreate(false)} onCreate={handleCreateOrder} />}

      {/* Click outside to close status dropdown */}
      {statusDropdownId && <div className="fixed inset-0 z-20" onClick={() => setStatusDropdownId(null)} />}
    </div>
  );
}
