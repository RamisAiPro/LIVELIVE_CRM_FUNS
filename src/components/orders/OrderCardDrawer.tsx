import React, { useState } from 'react';
import { getOrders, getLineItems, getEvents, updateOrderStatus, updateOrderField, addLineItem, removeLineItem, addOrderPayment, addOrderComment } from '@/hooks/useOrdersStore';
import { useAuth } from '@/contexts/AuthContext';
import { getCashboxes } from '@/hooks/useOrdersStore';
import StatusBadge from '@/components/common/StatusBadge';
import { X, Printer, Edit2, Send, Plus, Trash2, MoreHorizontal } from 'lucide-react';
import type { OrderStatus } from '@/types';
import { ORDER_STATUS_LABELS, ORDER_STATUS_GROUPS } from '@/types';
import { mockUsers, mockProducts } from '@/data/mock-data';
import { useForceUpdate } from '@/hooks/useForceUpdate';
import { toast } from 'sonner';

interface Props {
  orderId: string;
  onClose: () => void;
  onUpdate?: () => void;
}

export default function OrderCardDrawer({ orderId, onClose, onUpdate }: Props) {
  const { currentUser } = useAuth();
  const forceUpdate = useForceUpdate();
  const [activeTab, setActiveTab] = useState<'info' | 'works'>('info');
  const [comment, setComment] = useState('');
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [payAmount, setPayAmount] = useState('');
  const [showAddItem, setShowAddItem] = useState(false);
  const [addItemSearch, setAddItemSearch] = useState('');

  const order = getOrders().find(o => o.id === orderId);
  if (!order) return null;

  const lineItems = getLineItems().filter(li => li.order_id === orderId);
  const events = getEvents().filter(e => e.order_id === orderId);
  const cashboxes = getCashboxes();

  const total = lineItems.reduce((s, li) => s + li.price * li.quantity - li.discount, 0);
  const totalDiscount = lineItems.reduce((s, li) => s + li.discount, 0);

  const handleStatusChange = (status: OrderStatus) => {
    updateOrderStatus(orderId, status, currentUser.full_name);
    setShowStatusMenu(false);
    forceUpdate();
    onUpdate?.();
    toast.success(`Статус изменён на "${ORDER_STATUS_LABELS[status]}"`);
  };

  const handlePayment = () => {
    const amount = parseFloat(payAmount);
    if (isNaN(amount) || amount <= 0) return;
    addOrderPayment(orderId, amount, cashboxes[0]?.id || 'cb-1', currentUser.full_name);
    setShowPayment(false);
    setPayAmount('');
    forceUpdate();
    onUpdate?.();
    toast.success(`Оплата ${amount.toFixed(2)} ₽ принята`);
  };

  const handleAddComment = () => {
    if (!comment.trim()) return;
    addOrderComment(orderId, comment.trim(), currentUser.full_name);
    setComment('');
    forceUpdate();
  };

  const handleAddLineItem = (product: typeof mockProducts[0]) => {
    addLineItem(orderId, {
      name: product.name,
      type: product.is_service ? 'work' : 'product',
      price: product.price,
      quantity: 1,
      engineer_name: currentUser.full_name,
    }, currentUser.full_name);
    setShowAddItem(false);
    setAddItemSearch('');
    forceUpdate();
    onUpdate?.();
  };

  const handleRemoveLineItem = (liId: string) => {
    removeLineItem(orderId, liId, currentUser.full_name);
    forceUpdate();
    onUpdate?.();
  };

  const handleFieldSave = (field: string, value: any) => {
    updateOrderField(orderId, field, value, currentUser.full_name);
    forceUpdate();
    onUpdate?.();
  };

  const handlePrint = () => {
    const printContent = `
      <html><head><title>Заказ ${order.order_number}</title>
      <style>body{font-family:sans-serif;padding:20px}table{width:100%;border-collapse:collapse}td,th{border:1px solid #ddd;padding:8px;text-align:left}th{background:#f5f5f5}</style></head>
      <body>
        <h2>Квитанция приёма — ${order.order_number}</h2>
        <p>Дата: ${new Date(order.created_at).toLocaleString('ru-RU')}</p>
        <p>Клиент: ${order.counterparty_name} ${order.counterparty_phone}</p>
        <p>Устройство: ${order.device_type} ${order.device_brand || ''} ${order.device_model || ''}</p>
        <p>Неисправность: ${order.failure_description}</p>
        <p>Менеджер: ${order.manager_name}</p>
        <table><thead><tr><th>Наименование</th><th>Кол-во</th><th>Цена</th><th>Сумма</th></tr></thead>
        <tbody>${lineItems.map(li => `<tr><td>${li.name}</td><td>${li.quantity}</td><td>${li.price.toFixed(2)}</td><td>${(li.price * li.quantity).toFixed(2)}</td></tr>`).join('')}</tbody></table>
        <p><strong>Итого: ${total.toFixed(2)} руб</strong></p>
        <p>Оплачено: ${order.paid_amount.toFixed(2)} руб</p>
      </body></html>`;
    const w = window.open('', '_blank');
    if (w) { w.document.write(printContent); w.document.close(); w.print(); }
    toast.info('Документ отправлен на печать');
  };

  const statuses = ORDER_STATUS_GROUPS;

  const filteredProducts = addItemSearch
    ? mockProducts.filter(p => p.name.toLowerCase().includes(addItemSearch.toLowerCase()) || p.code.includes(addItemSearch))
    : mockProducts;

  const EVENT_COLORS: Record<string, string> = {
    warning: 'bg-warning', success: 'bg-success', info: 'bg-primary', destructive: 'bg-destructive',
    closed: 'bg-[hsl(174,84%,32%)]', payment: 'bg-destructive',
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-foreground/20" onClick={onClose} />
      <div className="flex" style={{ width: 'min(85vw, 1100px)' }}>
        {/* Main content */}
        <div className="flex-1 bg-card border-l shadow-2xl h-full overflow-y-auto flex flex-col">
          {/* Header */}
          <div className="sticky top-0 bg-card border-b z-10 px-5 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-base">Заказ №{order.order_number}</span>
              <div className="relative">
                <button onClick={() => setShowStatusMenu(!showStatusMenu)} className="p-1 hover:bg-muted rounded"><Edit2 size={14} className="text-muted-foreground" /></button>
                {showStatusMenu && (
                  <div className="absolute top-8 left-0 bg-popover border rounded-lg shadow-lg z-20 py-2 min-w-[200px] max-h-[400px] overflow-y-auto">
                    {statuses.map(group => (
                      <div key={group.label}>
                        <div className="px-3 py-1 text-[10px] font-semibold text-muted-foreground tracking-wider uppercase">{group.label}</div>
                        {group.statuses.map(s => (
                          <button key={s} onClick={() => handleStatusChange(s)} className={`w-full text-left px-3 py-1.5 text-xs hover:bg-muted flex items-center gap-2 ${order.status === s ? 'bg-muted font-semibold' : ''}`}>
                            <StatusBadge status={s} className="text-[10px]" />
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={handlePrint} className="p-1 hover:bg-muted rounded" title="Печать"><Printer size={16} /></button>
              <button onClick={() => setShowPayment(true)} className="p-1 hover:bg-muted rounded" title="Оплата"><span className="text-success font-bold text-sm">₽</span></button>
              <button onClick={onClose} className="p-1 hover:bg-muted rounded"><X size={16} /></button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b text-sm px-5">
            <button onClick={() => setActiveTab('info')} className={`px-4 py-2.5 ${activeTab === 'info' ? 'tab-active' : 'tab-inactive'}`}>ⓘ Информация о заказе</button>
            <button onClick={() => setActiveTab('works')} className={`px-4 py-2.5 ${activeTab === 'works' ? 'tab-active' : 'tab-inactive'}`}>Работы и материалы</button>
          </div>

          {/* Status */}
          <div className="px-5 py-3 flex justify-center"><StatusBadge status={order.status} className="text-sm" /></div>

          {/* Content */}
          <div className="flex-1 px-5 pb-4 overflow-y-auto">
            {activeTab === 'info' && (
              <div className="space-y-4">
                {/* Order type */}
                <div>
                  <label className="text-[10px] uppercase font-semibold text-muted-foreground tracking-wide">Тип заказа</label>
                  <select className="w-full border rounded px-3 py-2 text-sm bg-background mt-1" value={order.order_type} onChange={e => handleFieldSave('order_type', e.target.value)}>
                    <option>Впервые</option><option>Повторный</option><option>Гарантийный</option><option>Сервисный Центр</option>
                  </select>
                </div>
                {/* Client */}
                <div>
                  <label className="text-[10px] uppercase font-semibold text-muted-foreground tracking-wide">Клиент</label>
                  <div className="grid grid-cols-2 gap-2 mt-1">
                    <div><label className="text-[10px] text-muted-foreground">Город</label><input className="w-full border rounded px-2 py-1.5 text-sm bg-background" defaultValue={order.city || ''} onBlur={e => handleFieldSave('city', e.target.value)} /></div>
                    <div><label className="text-[10px] text-muted-foreground">Улица</label><input className="w-full border rounded px-2 py-1.5 text-sm bg-background" defaultValue={order.street || ''} onBlur={e => handleFieldSave('street', e.target.value)} /></div>
                    <div><label className="text-[10px] text-muted-foreground">Дом</label><input className="w-full border rounded px-2 py-1.5 text-sm bg-background" defaultValue={order.house || ''} onBlur={e => handleFieldSave('house', e.target.value)} /></div>
                    <div><label className="text-[10px] text-muted-foreground">Кв.</label><input className="w-full border rounded px-2 py-1.5 text-sm bg-background" defaultValue={order.apartment || ''} onBlur={e => handleFieldSave('apartment', e.target.value)} /></div>
                    <div><label className="text-[10px] text-muted-foreground">Подъезд</label><input className="w-full border rounded px-2 py-1.5 text-sm bg-background" defaultValue={order.entrance || ''} onBlur={e => handleFieldSave('entrance', e.target.value)} /></div>
                    <div><label className="text-[10px] text-muted-foreground">Этаж</label><input className="w-full border rounded px-2 py-1.5 text-sm bg-background" defaultValue={order.floor || ''} onBlur={e => handleFieldSave('floor', e.target.value)} /></div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <div><label className="text-[10px] text-muted-foreground">Имя</label><div className="text-sm font-medium px-2 py-1.5 border rounded bg-muted/30">{order.counterparty_name}</div></div>
                    <div><label className="text-[10px] text-muted-foreground">Телефон</label><div className="text-sm font-mono px-2 py-1.5 border rounded bg-muted/30">{order.counterparty_phone}</div></div>
                  </div>
                  <div className="mt-2">
                    <label className="text-[10px] text-muted-foreground">Рекламный источник</label>
                    <input className="w-full border rounded px-2 py-1.5 text-sm bg-background" defaultValue={order.ad_source || ''} onBlur={e => handleFieldSave('ad_source', e.target.value)} />
                  </div>
                </div>
                {/* Device */}
                <div>
                  <label className="text-[10px] uppercase font-semibold text-muted-foreground tracking-wide">Устройство и неисправности</label>
                  <div className="grid grid-cols-2 gap-2 mt-1">
                    <div><label className="text-[10px] text-muted-foreground">Тип устройства</label><input className="w-full border rounded px-2 py-1.5 text-sm bg-background" defaultValue={order.device_type} onBlur={e => handleFieldSave('device_type', e.target.value)} /></div>
                    <div><label className="text-[10px] text-muted-foreground">Бренд</label><input className="w-full border rounded px-2 py-1.5 text-sm bg-background" defaultValue={order.device_brand || ''} onBlur={e => handleFieldSave('device_brand', e.target.value)} /></div>
                    <div><label className="text-[10px] text-muted-foreground">Модель</label><input className="w-full border rounded px-2 py-1.5 text-sm bg-background" defaultValue={order.device_model || ''} onBlur={e => handleFieldSave('device_model', e.target.value)} /></div>
                    <div><label className="text-[10px] text-muted-foreground">Серийный номер</label><input className="w-full border rounded px-2 py-1.5 text-sm bg-background" defaultValue={order.serial_number || ''} onBlur={e => handleFieldSave('serial_number', e.target.value)} /></div>
                  </div>
                  <div className="mt-2">
                    <label className="text-[10px] text-muted-foreground">Неисправность</label>
                    <textarea className="w-full border rounded px-2 py-1.5 text-sm bg-background" rows={2} defaultValue={order.failure_description} onBlur={e => handleFieldSave('failure_description', e.target.value)} />
                  </div>
                  <div className="mt-2">
                    <label className="text-[10px] text-muted-foreground">Внешний вид / Комплектация</label>
                    <textarea className="w-full border rounded px-2 py-1.5 text-sm bg-background" rows={2} defaultValue={order.appearance || ''} onBlur={e => handleFieldSave('appearance', e.target.value)} />
                  </div>
                </div>
                {/* Additional */}
                <div>
                  <label className="text-[10px] uppercase font-semibold text-muted-foreground tracking-wide">Дополнительная информация</label>
                  <div className="grid grid-cols-2 gap-2 mt-1">
                    <div>
                      <label className="text-[10px] text-muted-foreground">Менеджер</label>
                      <select className="w-full border rounded px-2 py-1.5 text-sm bg-background" value={order.manager_id} onChange={e => { const u = mockUsers.find(u => u.id === e.target.value); if (u) { handleFieldSave('manager_id', u.id); handleFieldSave('manager_name', u.full_name); } }}>
                        {mockUsers.map(u => <option key={u.id} value={u.id}>{u.full_name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] text-muted-foreground">Мастер</label>
                      <select className="w-full border rounded px-2 py-1.5 text-sm bg-background" value={order.engineer_id || ''} onChange={e => { const u = mockUsers.find(u => u.id === e.target.value); handleFieldSave('engineer_id', e.target.value); handleFieldSave('engineer_name', u?.full_name || ''); }}>
                        <option value="">Не назначен</option>
                        {mockUsers.filter(u => u.roles.includes('engineer')).map(u => <option key={u.id} value={u.id}>{u.full_name}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="mt-2">
                    <label className="text-[10px] text-muted-foreground">Вердикт / рекомендации</label>
                    <textarea className="w-full border rounded px-2 py-1.5 text-sm bg-background" rows={2} defaultValue={order.verdict || ''} onBlur={e => handleFieldSave('verdict', e.target.value)} />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'works' && (
              <div className="space-y-4">
                {/* Add work/part controls */}
                <div className="flex items-center gap-2 text-sm">
                  <button onClick={() => setShowAddItem(true)} className="btn-create text-xs"><Plus size={14} /> Добавить позицию</button>
                </div>

                {showAddItem && (
                  <div className="border rounded-lg p-3 bg-muted/20 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium">Выберите позицию</span>
                      <button onClick={() => setShowAddItem(false)}><X size={14} /></button>
                    </div>
                    <input value={addItemSearch} onChange={e => setAddItemSearch(e.target.value)} placeholder="Поиск товаров и работ..." className="search-input w-full text-xs" />
                    <div className="max-h-40 overflow-y-auto space-y-1">
                      {filteredProducts.map(p => (
                        <div key={p.id} className="flex items-center justify-between text-xs p-1.5 hover:bg-muted rounded cursor-pointer" onClick={() => handleAddLineItem(p)}>
                          <div><div>{p.name}</div><div className="text-muted-foreground">{p.code} · {p.category}</div></div>
                          <span className="font-mono">{p.price > 0 ? `${p.price.toFixed(2)} ₽` : ''}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Line items table */}
                <table className="enterprise-table">
                  <thead>
                    <tr><th>Наименование</th><th>Кол-во</th><th>Гарантия</th><th>Цена, руб</th><th>Сумма, руб</th><th></th></tr>
                  </thead>
                  <tbody>
                    {lineItems.map(li => (
                      <tr key={li.id}>
                        <td><div className="text-xs"><div>{li.name}</div><div className="text-muted-foreground">{li.engineer_name}</div></div></td>
                        <td className="text-xs font-mono">{li.quantity}</td>
                        <td className="text-xs">{li.warranty_days > 0 ? 'да' : 'нет'}</td>
                        <td className="text-xs font-mono">{li.price.toFixed(2)}</td>
                        <td className="text-xs font-mono font-medium">{(li.price * li.quantity - li.discount).toFixed(2)}</td>
                        <td><button onClick={() => handleRemoveLineItem(li.id)} className="text-destructive hover:bg-destructive/10 rounded p-1"><Trash2 size={12} /></button></td>
                      </tr>
                    ))}
                    {lineItems.length === 0 && <tr><td colSpan={6} className="text-center text-xs text-muted-foreground py-4">Нет записей</td></tr>}
                  </tbody>
                </table>

                {/* Totals */}
                <div className="text-right space-y-1 text-sm">
                  <div className="flex justify-end gap-4">
                    <span className="text-muted-foreground">Всего:</span>
                    <span className="font-mono font-medium w-24 text-right">{total.toFixed(2)} руб</span>
                  </div>
                  {totalDiscount > 0 && <div className="flex justify-end gap-4"><span className="text-muted-foreground">Скидка:</span><span className="font-mono w-24 text-right">{totalDiscount.toFixed(2)} руб</span></div>}
                  <div className="flex justify-end gap-4">
                    <span className="text-muted-foreground">Внесено:</span>
                    <span className="font-mono font-medium text-success w-24 text-right">{order.paid_amount.toFixed(2)} руб</span>
                  </div>
                  {total - order.paid_amount > 0 && (
                    <div className="flex justify-end gap-4">
                      <span className="text-muted-foreground">Остаток:</span>
                      <span className="font-mono font-medium text-destructive w-24 text-right">{(total - order.paid_amount).toFixed(2)} руб</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-xs text-muted-foreground">Вердикт / рекомендации контрагенту</label>
                  <textarea className="w-full border rounded px-3 py-2 text-sm mt-1 bg-background" rows={3} defaultValue={order.verdict || ''} onBlur={e => handleFieldSave('verdict', e.target.value)} />
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t px-5 py-3 flex items-center justify-between gap-3">
            <button onClick={onClose} className="border px-4 py-2 rounded text-sm hover:bg-muted">Закрыть</button>
            <div className="flex items-center gap-2">
              <button onClick={handlePrint} className="border px-3 py-2 rounded text-sm hover:bg-muted flex items-center gap-1"><Printer size={14} /> Печать</button>
              <button onClick={() => setShowPayment(true)} className="bg-success text-white px-3 py-2 rounded text-sm hover:opacity-90 flex items-center gap-1"><span className="font-bold">₽</span> Оплата</button>
            </div>
          </div>
        </div>

        {/* History timeline */}
        <div className="w-[320px] bg-card border-l h-full flex flex-col">
          <div className="px-4 py-3 border-b">
            <h3 className="font-semibold text-sm">История</h3>
            <div className="text-xs text-muted-foreground mt-0.5">
              {new Date(order.created_at).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' })} - {new Date(order.created_at).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-3">
            <div className="relative">
              <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-border" />
              <div className="space-y-4">
                {events.map(ev => {
                  const dotColor = EVENT_COLORS[ev.color || 'info'] || 'bg-muted-foreground';
                  const allStatusLabels = Object.values(ORDER_STATUS_LABELS);
                  const isStatusBadge = ev.event_type === 'status_change' && allStatusLabels.includes(ev.description);
                  const statusKey = isStatusBadge ? (Object.entries(ORDER_STATUS_LABELS).find(([, v]) => v === ev.description)?.[0] as OrderStatus | undefined) : undefined;
                  const time = new Date(ev.created_at).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
                  return (
                    <div key={ev.id} className="flex gap-3 relative">
                      <div className={`w-4 h-4 rounded-full ${dotColor} flex-shrink-0 mt-0.5 z-10 flex items-center justify-center`}>
                        {ev.event_type === 'payment' && <span className="text-[8px] text-white font-bold">₽</span>}
                      </div>
                      <div className="flex-1 min-w-0">
                        {isStatusBadge && statusKey ? (
                          <div className="flex items-center justify-between">
                            <StatusBadge status={statusKey} className="text-[10px]" />
                            <span className="text-[10px] text-muted-foreground">{time}</span>
                          </div>
                        ) : (
                          <>
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-medium">{ev.description}</span>
                              <span className="text-[10px] text-muted-foreground">{time}</span>
                            </div>
                            {ev.details && <div className="text-[11px] text-muted-foreground mt-0.5 whitespace-pre-line">{ev.details}</div>}
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          {/* Comment input */}
          <div className="border-t px-4 py-3">
            <div className="flex items-center gap-2">
              <input value={comment} onChange={e => setComment(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleAddComment(); } }} placeholder="Введите комментарий..." className="search-input flex-1 text-xs" />
              <button onClick={handleAddComment} className="p-1.5 rounded hover:bg-muted"><Send size={14} className="text-primary" /></button>
            </div>
          </div>
        </div>
      </div>

      {/* Payment modal */}
      {showPayment && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center">
          <div className="absolute inset-0 bg-foreground/30" onClick={() => setShowPayment(false)} />
          <div className="relative bg-card rounded-lg shadow-2xl w-[360px] p-4">
            <h3 className="font-semibold text-sm mb-3">Принять оплату</h3>
            <div className="space-y-2">
              <div><label className="text-xs text-muted-foreground">Сумма к оплате: {(total - order.paid_amount).toFixed(2)} ₽</label></div>
              <input type="number" value={payAmount} onChange={e => setPayAmount(e.target.value)} placeholder="Сумма" className="w-full border rounded px-2 py-1.5 text-sm bg-background" />
              <div className="flex gap-2 justify-end">
                <button onClick={() => setShowPayment(false)} className="border px-3 py-1.5 rounded text-sm hover:bg-muted">Отмена</button>
                <button onClick={handlePayment} className="bg-success text-white px-3 py-1.5 rounded text-sm hover:opacity-90">Принять</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
