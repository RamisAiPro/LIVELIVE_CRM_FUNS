import React, { useState } from 'react';
import { mockCounterparties, mockOrders } from '@/data/mock-data';
import { getOrders } from '@/hooks/useOrdersStore';
import { Plus, Search, X, Phone, FileText, ClipboardList, Edit2 } from 'lucide-react';
import { COUNTERPARTY_TYPE_LABELS } from '@/types';
import type { Counterparty, CounterpartyType } from '@/types';
import { toast } from 'sonner';

export default function Counterparties() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [selected, setSelected] = useState<Counterparty | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editForm, setEditForm] = useState<Partial<Counterparty>>({});
  const [cpList, setCpList] = useState(mockCounterparties);

  const filtered = cpList.filter(cp => {
    if (cp.type === undefined) return false;
    if (typeFilter && cp.type !== typeFilter) return false;
    if (search) {
      const s = search.toLowerCase();
      return cp.name.toLowerCase().includes(s) || (cp.phone || '').includes(s) || (cp.address || '').toLowerCase().includes(s) || (cp.email || '').toLowerCase().includes(s);
    }
    return true;
  });

  const ordersByCounterparty = (cpId: string) => getOrders().filter(o => o.counterparty_id === cpId);

  const handleCreate = () => {
    if (!editForm.name) { toast.error('Укажите имя'); return; }
    const newCp: Counterparty = {
      id: `cp-${Date.now()}`,
      organization_id: 'org-1',
      type: (editForm.type as CounterpartyType) || 'individual',
      name: editForm.name || '',
      phone: editForm.phone,
      email: editForm.email,
      address: editForm.address,
      notes: editForm.notes,
      created_at: new Date().toISOString(),
    };
    setCpList(prev => [newCp, ...prev]);
    setShowCreate(false);
    setEditForm({});
    setSelected(newCp);
    toast.success('Контрагент создан');
  };

  const handleSaveEdit = () => {
    if (!selected) return;
    setCpList(prev => prev.map(cp => cp.id === selected.id ? { ...cp, ...editForm } : cp));
    setSelected(prev => prev ? { ...prev, ...editForm } : prev);
    setEditMode(false);
    toast.success('Сохранено');
  };

  return (
    <div className="flex gap-4">
      <div className={`${selected ? 'flex-1' : 'w-full'} min-w-0`}>
        <h1 className="page-header mb-4">Контрагенты</h1>
        <div className="filter-bar mb-4">
          <button onClick={() => { setShowCreate(true); setEditForm({ type: 'individual' }); }} className="btn-create"><Plus size={16} /> Создать</button>
          <div className="flex items-center gap-1 border rounded-md px-2 py-1 bg-card">
            <Search size={14} className="text-muted-foreground" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Поиск..." className="search-input border-0 p-0" />
          </div>
          <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="border rounded px-2 py-1.5 text-sm bg-card">
            <option value="">Тип контрагента</option>
            <option value="individual">Частное лицо</option>
            <option value="legal_entity">Юр. лицо</option>
            <option value="supplier">Поставщик</option>
          </select>
        </div>
        <div className="border rounded-lg overflow-hidden bg-card">
          <table className="enterprise-table">
            <thead><tr><th>Контрагентов - {filtered.length} ↓</th><th>Тип</th><th>Телефон</th><th>Email</th><th>Адрес</th><th>Менеджер</th></tr></thead>
            <tbody>
              {filtered.map(cp => (
                <tr key={cp.id} className={`cursor-pointer ${selected?.id === cp.id ? 'bg-primary/5' : ''}`} onClick={() => { setSelected(cp); setEditMode(false); }}>
                  <td className="text-xs font-medium text-primary">{cp.name}</td>
                  <td className="text-xs">{COUNTERPARTY_TYPE_LABELS[cp.type]}</td>
                  <td className="text-xs font-mono">{cp.phone}</td>
                  <td className="text-xs">{cp.email || ''}</td>
                  <td className="text-xs max-w-[200px] truncate">{cp.address || ''}</td>
                  <td className="text-xs text-muted-foreground">{cp.manager_name || ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right drawer */}
      {selected && (
        <div className="w-[360px] card-widget flex-shrink-0 overflow-y-auto max-h-[calc(100vh-120px)]">
          <div className="flex items-center justify-between mb-3">
            <span className="font-semibold text-sm">{selected.name}</span>
            <div className="flex items-center gap-1">
              <button onClick={() => { setEditMode(true); setEditForm({ name: selected.name, phone: selected.phone, email: selected.email, address: selected.address, notes: selected.notes, type: selected.type }); }} className="p-1 hover:bg-muted rounded"><Edit2 size={14} /></button>
              <button onClick={() => { setSelected(null); setEditMode(false); }}><X size={16} /></button>
            </div>
          </div>

          {editMode ? (
            <div className="space-y-2">
              <div><label className="text-[10px] text-muted-foreground">Имя</label><input className="w-full border rounded px-2 py-1.5 text-sm bg-background" value={editForm.name || ''} onChange={e => setEditForm(p => ({ ...p, name: e.target.value }))} /></div>
              <div><label className="text-[10px] text-muted-foreground">Тип</label>
                <select className="w-full border rounded px-2 py-1.5 text-sm bg-background" value={editForm.type || ''} onChange={e => setEditForm(p => ({ ...p, type: e.target.value as CounterpartyType }))}>
                  <option value="individual">Частное лицо</option><option value="legal_entity">Юр. лицо</option><option value="supplier">Поставщик</option>
                </select>
              </div>
              <div><label className="text-[10px] text-muted-foreground">Телефон</label><input className="w-full border rounded px-2 py-1.5 text-sm bg-background" value={editForm.phone || ''} onChange={e => setEditForm(p => ({ ...p, phone: e.target.value }))} /></div>
              <div><label className="text-[10px] text-muted-foreground">Email</label><input className="w-full border rounded px-2 py-1.5 text-sm bg-background" value={editForm.email || ''} onChange={e => setEditForm(p => ({ ...p, email: e.target.value }))} /></div>
              <div><label className="text-[10px] text-muted-foreground">Адрес</label><input className="w-full border rounded px-2 py-1.5 text-sm bg-background" value={editForm.address || ''} onChange={e => setEditForm(p => ({ ...p, address: e.target.value }))} /></div>
              <div><label className="text-[10px] text-muted-foreground">Примечание</label><textarea className="w-full border rounded px-2 py-1.5 text-sm bg-background" rows={2} value={editForm.notes || ''} onChange={e => setEditForm(p => ({ ...p, notes: e.target.value }))} /></div>
              <div className="flex gap-2">
                <button onClick={() => setEditMode(false)} className="border px-3 py-1.5 rounded text-xs hover:bg-muted flex-1">Отмена</button>
                <button onClick={handleSaveEdit} className="btn-create flex-1 justify-center text-xs">Сохранить</button>
              </div>
            </div>
          ) : (
            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <div><span className="text-muted-foreground">Тип:</span> {COUNTERPARTY_TYPE_LABELS[selected.type]}</div>
                <div><span className="text-muted-foreground">Телефон:</span> <span className="font-mono">{selected.phone || '—'}</span></div>
                {selected.email && <div><span className="text-muted-foreground">Email:</span> {selected.email}</div>}
                {selected.address && <div><span className="text-muted-foreground">Адрес:</span> {selected.address}</div>}
                {selected.notes && <div><span className="text-muted-foreground">Примечание:</span> {selected.notes}</div>}
                {selected.manager_name && <div><span className="text-muted-foreground">Менеджер:</span> {selected.manager_name}</div>}
                <div><span className="text-muted-foreground">Создан:</span> {new Date(selected.created_at).toLocaleDateString('ru-RU')}</div>
              </div>

              {/* Orders of this counterparty */}
              <div className="border-t pt-2">
                <h4 className="font-medium text-xs mb-1 flex items-center gap-1"><ClipboardList size={12} /> Заказы ({ordersByCounterparty(selected.id).length})</h4>
                <div className="space-y-1 max-h-40 overflow-y-auto">
                  {ordersByCounterparty(selected.id).slice(0, 10).map(o => (
                    <div key={o.id} className="flex items-center justify-between text-[11px] border-b pb-1">
                      <span className="font-mono">{o.order_number}</span>
                      <span className="text-muted-foreground">{o.device_type}</span>
                      <span className="font-mono">{o.total_amount > 0 ? `${o.total_amount} ₽` : ''}</span>
                    </div>
                  ))}
                  {ordersByCounterparty(selected.id).length === 0 && <div className="text-muted-foreground">Нет заказов</div>}
                </div>
              </div>

              <div className="border-t pt-2 space-y-1">
                <button className="btn-create w-full justify-center text-xs">Создать заказ</button>
                <button className="w-full border rounded px-3 py-1.5 text-xs hover:bg-muted flex items-center gap-1 justify-center"><Phone size={12} /> Позвонить</button>
                <button className="w-full border rounded px-3 py-1.5 text-xs hover:bg-muted flex items-center gap-1 justify-center"><FileText size={12} /> Акт сверки</button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Create dialog */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-foreground/20" onClick={() => setShowCreate(false)} />
          <div className="relative bg-card rounded-lg shadow-2xl w-[450px] p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-sm">Новый контрагент</h3>
              <button onClick={() => setShowCreate(false)}><X size={16} /></button>
            </div>
            <div className="space-y-2">
              <div><label className="text-xs text-muted-foreground">Имя *</label><input className="w-full border rounded px-2 py-1.5 text-sm bg-background" value={editForm.name || ''} onChange={e => setEditForm(p => ({ ...p, name: e.target.value }))} /></div>
              <div><label className="text-xs text-muted-foreground">Тип</label>
                <select className="w-full border rounded px-2 py-1.5 text-sm bg-background" value={editForm.type || 'individual'} onChange={e => setEditForm(p => ({ ...p, type: e.target.value as CounterpartyType }))}>
                  <option value="individual">Частное лицо</option><option value="legal_entity">Юр. лицо</option><option value="supplier">Поставщик</option>
                </select>
              </div>
              <div><label className="text-xs text-muted-foreground">Телефон</label><input className="w-full border rounded px-2 py-1.5 text-sm bg-background" value={editForm.phone || ''} onChange={e => setEditForm(p => ({ ...p, phone: e.target.value }))} /></div>
              <div><label className="text-xs text-muted-foreground">Email</label><input className="w-full border rounded px-2 py-1.5 text-sm bg-background" value={editForm.email || ''} onChange={e => setEditForm(p => ({ ...p, email: e.target.value }))} /></div>
              <div><label className="text-xs text-muted-foreground">Адрес</label><input className="w-full border rounded px-2 py-1.5 text-sm bg-background" value={editForm.address || ''} onChange={e => setEditForm(p => ({ ...p, address: e.target.value }))} /></div>
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button onClick={() => setShowCreate(false)} className="border px-3 py-1.5 rounded text-sm hover:bg-muted">Отмена</button>
              <button onClick={handleCreate} className="btn-create">Создать</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
