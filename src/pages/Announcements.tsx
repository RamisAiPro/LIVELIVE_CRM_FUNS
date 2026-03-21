import React, { useState, useMemo } from 'react';
import { mockAnnouncements as initialAnnouncements, mockProducts } from '@/data/mock-data';
import { Search, Settings2, Plus, X, Edit2, Eye, EyeOff, Archive, Filter } from 'lucide-react';
import type { Announcement } from '@/types';
import { toast } from 'sonner';

export default function Announcements() {
  const [search, setSearch] = useState('');
  const [announcements, setAnnouncements] = useState(initialAnnouncements);
  const [showCreate, setShowCreate] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState<Partial<Announcement>>({});
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'unpublished'>('all');
  const [selectedAnn, setSelectedAnn] = useState<Announcement | null>(null);

  const filtered = useMemo(() => {
    let list = announcements;
    if (statusFilter === 'published') list = list.filter(a => a.is_published);
    if (statusFilter === 'unpublished') list = list.filter(a => !a.is_published);
    if (search) {
      const s = search.toLowerCase();
      list = list.filter(a => a.name.toLowerCase().includes(s) || a.company.toLowerCase().includes(s));
    }
    return list;
  }, [announcements, search, statusFilter]);

  const openEdit = (a: Announcement) => {
    setEditId(a.id);
    setForm({ name: a.name, quantity: a.quantity, unit: a.unit, price: a.price, currency: a.currency, company: a.company, notes: a.notes, is_published: a.is_published });
  };

  const handleSave = () => {
    if (editId) {
      setAnnouncements(prev => prev.map(a => a.id === editId ? { ...a, ...form } as Announcement : a));
      setEditId(null);
      toast.success('Объявление обновлено');
    } else {
      if (!form.name) { toast.error('Укажите наименование'); return; }
      const newA: Announcement = {
        id: `an-${Date.now()}`,
        name: form.name || '',
        quantity: form.quantity || 1,
        unit: form.unit || 'шт',
        price: form.price || 0,
        currency: form.currency || '₽',
        company: form.company || '',
        notes: form.notes,
        is_published: true,
        created_at: new Date().toISOString(),
      };
      setAnnouncements(prev => [newA, ...prev]);
      setShowCreate(false);
      toast.success('Объявление создано');
    }
    setForm({});
  };

  const togglePublish = (id: string) => {
    setAnnouncements(prev => prev.map(a => a.id === id ? { ...a, is_published: !a.is_published } : a));
    toast.success('Статус изменён');
  };

  const archiveAnn = (id: string) => {
    setAnnouncements(prev => prev.filter(a => a.id !== id));
    setSelectedAnn(null);
    toast.success('Объявление архивировано');
  };

  // Find linked product
  const findLinkedProduct = (name: string) => mockProducts.find(p => p.name.toLowerCase().includes(name.toLowerCase().substring(0, 10)));

  return (
    <div className="flex gap-4">
      <div className={`${selectedAnn ? 'flex-1' : 'w-full'} min-w-0`}>
        <div className="mb-1">
          <h1 className="page-header">Объявления</h1>
          <p className="text-xs text-muted-foreground mt-1">Общая витрина запчастей и товаров от сервисных центров.</p>
        </div>

        <div className="filter-bar mb-4 mt-3">
          <button onClick={() => { setShowCreate(true); setForm({ unit: 'шт', currency: '₽', quantity: 1, price: 0 }); }} className="btn-create"><Plus size={16} /> Создать</button>
          <div className="flex items-center gap-1 border rounded-md px-2 py-1 bg-card">
            <Search size={14} className="text-muted-foreground" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Поиск..." className="search-input border-0 p-0" />
          </div>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value as any)} className="border rounded px-2 py-1.5 text-sm bg-card">
            <option value="all">Все статусы</option>
            <option value="published">Опубликованные</option>
            <option value="unpublished">Снятые</option>
          </select>
        </div>

        <div className="border rounded-lg overflow-hidden bg-card">
          <table className="enterprise-table">
            <thead>
              <tr><th>Наименование ↓</th><th>Кол-во</th><th>Цена</th><th>Фирма ▽</th><th>Примечание</th><th>Статус</th><th></th></tr>
            </thead>
            <tbody>
              {filtered.map(a => (
                <tr key={a.id} className={`cursor-pointer ${!a.is_published ? 'opacity-50' : ''} ${selectedAnn?.id === a.id ? 'bg-primary/5' : ''}`} onClick={() => setSelectedAnn(a)}>
                  <td className="text-xs">{a.name}</td>
                  <td className="text-xs font-mono">{a.quantity} {a.unit}.</td>
                  <td className="text-xs font-mono">{a.price.toFixed(2)} {a.currency}</td>
                  <td className="text-xs">{a.company}</td>
                  <td className="text-xs text-muted-foreground max-w-[150px] truncate">{a.notes || ''}</td>
                  <td className="text-xs">{a.is_published ? <span className="text-success">Опубл.</span> : <span className="text-muted-foreground">Снято</span>}</td>
                  <td>
                    <div className="flex gap-1" onClick={e => e.stopPropagation()}>
                      <button onClick={() => openEdit(a)} className="p-1 hover:bg-muted rounded"><Edit2 size={12} /></button>
                      <button onClick={() => togglePublish(a.id)} className="p-1 hover:bg-muted rounded">
                        {a.is_published ? <EyeOff size={12} /> : <Eye size={12} />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right detail panel */}
      {selectedAnn && (
        <div className="w-[320px] card-widget flex-shrink-0 overflow-y-auto max-h-[calc(100vh-120px)]">
          <div className="flex items-center justify-between mb-3">
            <span className="font-semibold text-sm">Объявление</span>
            <button onClick={() => setSelectedAnn(null)}><X size={16} /></button>
          </div>
          <div className="space-y-2 text-xs">
            <div><span className="text-muted-foreground">Наименование:</span> {selectedAnn.name}</div>
            <div><span className="text-muted-foreground">Количество:</span> {selectedAnn.quantity} {selectedAnn.unit}</div>
            <div><span className="text-muted-foreground">Цена:</span> {selectedAnn.price.toFixed(2)} {selectedAnn.currency}</div>
            <div><span className="text-muted-foreground">Фирма:</span> {selectedAnn.company}</div>
            {selectedAnn.notes && <div><span className="text-muted-foreground">Примечание:</span> {selectedAnn.notes}</div>}
            <div><span className="text-muted-foreground">Статус:</span> {selectedAnn.is_published ? 'Опубликовано' : 'Снято с публикации'}</div>
            <div><span className="text-muted-foreground">Создано:</span> {new Date(selectedAnn.created_at).toLocaleDateString('ru-RU')}</div>
            {(() => {
              const linked = findLinkedProduct(selectedAnn.name);
              return linked ? <div><span className="text-muted-foreground">Связанный товар:</span> <span className="text-primary">{linked.name}</span> (остаток: {linked.quantity})</div> : null;
            })()}
          </div>
          <div className="border-t pt-3 mt-3 space-y-1">
            <button onClick={() => openEdit(selectedAnn)} className="btn-create w-full justify-center text-xs">Редактировать</button>
            <button onClick={() => togglePublish(selectedAnn.id)} className="w-full border rounded px-3 py-1.5 text-xs hover:bg-muted">
              {selectedAnn.is_published ? 'Снять с публикации' : 'Опубликовать'}
            </button>
            <button onClick={() => archiveAnn(selectedAnn.id)} className="w-full border border-destructive/30 rounded px-3 py-1.5 text-xs text-destructive hover:bg-destructive/5">
              Архивировать
            </button>
          </div>
        </div>
      )}

      {/* Create/Edit modal */}
      {(showCreate || editId) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-foreground/20" onClick={() => { setShowCreate(false); setEditId(null); setForm({}); }} />
          <div className="relative bg-card rounded-lg shadow-2xl w-[450px] p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-sm">{editId ? 'Редактировать объявление' : 'Новое объявление'}</h3>
              <button onClick={() => { setShowCreate(false); setEditId(null); setForm({}); }}><X size={16} /></button>
            </div>
            <div className="space-y-2">
              <div><label className="text-xs text-muted-foreground">Наименование *</label><input className="w-full border rounded px-2 py-1.5 text-sm bg-background" value={form.name || ''} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} /></div>
              <div className="grid grid-cols-3 gap-2">
                <div><label className="text-xs text-muted-foreground">Кол-во</label><input type="number" className="w-full border rounded px-2 py-1.5 text-sm bg-background" value={form.quantity || 0} onChange={e => setForm(p => ({ ...p, quantity: parseInt(e.target.value) || 0 }))} /></div>
                <div><label className="text-xs text-muted-foreground">Цена</label><input type="number" className="w-full border rounded px-2 py-1.5 text-sm bg-background" value={form.price || 0} onChange={e => setForm(p => ({ ...p, price: parseFloat(e.target.value) || 0 }))} /></div>
                <div><label className="text-xs text-muted-foreground">Ед.</label><input className="w-full border rounded px-2 py-1.5 text-sm bg-background" value={form.unit || 'шт'} onChange={e => setForm(p => ({ ...p, unit: e.target.value }))} /></div>
              </div>
              <div><label className="text-xs text-muted-foreground">Фирма</label><input className="w-full border rounded px-2 py-1.5 text-sm bg-background" value={form.company || ''} onChange={e => setForm(p => ({ ...p, company: e.target.value }))} /></div>
              <div><label className="text-xs text-muted-foreground">Примечание</label><textarea className="w-full border rounded px-2 py-1.5 text-sm bg-background" rows={2} value={form.notes || ''} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))} /></div>
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button onClick={() => { setShowCreate(false); setEditId(null); setForm({}); }} className="border px-3 py-1.5 rounded text-sm hover:bg-muted">Отмена</button>
              <button onClick={handleSave} className="btn-create">{editId ? 'Сохранить' : 'Создать'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
