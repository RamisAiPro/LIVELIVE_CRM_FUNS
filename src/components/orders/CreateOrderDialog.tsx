import React, { useState } from 'react';
import { X } from 'lucide-react';
import { mockCounterparties, mockDeviceTypes, mockDeviceBrands, mockAdSources, mockUsers } from '@/data/mock-data';

interface Props {
  onClose: () => void;
  onCreate: (data: any) => void;
}

export default function CreateOrderDialog({ onClose, onCreate }: Props) {
  const [form, setForm] = useState({
    counterparty_id: '', device_type: '', brand: '', model: '',
    failure: '', order_type: 'Впервые', ad_source: '',
    engineer_id: '', notes: '', phone_search: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const update = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  };

  // Auto-search counterparty by phone
  const matchedByPhone = form.phone_search
    ? mockCounterparties.filter(cp => (cp.phone || '').includes(form.phone_search))
    : [];

  const handleSubmit = () => {
    const newErrors: Record<string, string> = {};
    if (!form.counterparty_id) newErrors.counterparty_id = 'Выберите клиента';
    if (!form.device_type) newErrors.device_type = 'Выберите устройство';
    if (!form.failure) newErrors.failure = 'Укажите неисправность';
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
    onCreate(form);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-foreground/20" onClick={onClose} />
      <div className="relative bg-card rounded-lg shadow-2xl w-[600px] max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="font-semibold text-sm">Новый заказ</h2>
          <button onClick={onClose} className="p-1 hover:bg-muted rounded"><X size={16} /></button>
        </div>
        <div className="p-4 space-y-3">
          <div>
            <label className="text-xs text-muted-foreground">Поиск по телефону</label>
            <input placeholder="+7..." className="w-full border rounded px-2 py-1.5 text-sm mt-1 bg-background" value={form.phone_search} onChange={e => update('phone_search', e.target.value)} />
            {matchedByPhone.length > 0 && form.phone_search && !form.counterparty_id && (
              <div className="border rounded mt-1 max-h-32 overflow-y-auto bg-popover">
                {matchedByPhone.map(cp => (
                  <div key={cp.id} className="px-2 py-1 text-xs hover:bg-muted cursor-pointer" onClick={() => { update('counterparty_id', cp.id); update('phone_search', cp.phone || ''); }}>
                    {cp.name} — {cp.phone}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Контрагент *</label>
            <select className={`w-full border rounded px-2 py-1.5 text-sm mt-1 bg-background ${errors.counterparty_id ? 'border-destructive' : ''}`} value={form.counterparty_id} onChange={e => update('counterparty_id', e.target.value)}>
              <option value="">Выберите клиента</option>
              {mockCounterparties.map(cp => <option key={cp.id} value={cp.id}>{cp.name} — {cp.phone}</option>)}
            </select>
            {errors.counterparty_id && <span className="text-[10px] text-destructive">{errors.counterparty_id}</span>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-muted-foreground">Тип устройства *</label>
              <select className={`w-full border rounded px-2 py-1.5 text-sm mt-1 bg-background ${errors.device_type ? 'border-destructive' : ''}`} value={form.device_type} onChange={e => update('device_type', e.target.value)}>
                <option value="">Выберите</option>
                {mockDeviceTypes.map(dt => <option key={dt.id} value={dt.name}>{dt.name}</option>)}
              </select>
              {errors.device_type && <span className="text-[10px] text-destructive">{errors.device_type}</span>}
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Бренд</label>
              <select className="w-full border rounded px-2 py-1.5 text-sm mt-1 bg-background" value={form.brand} onChange={e => update('brand', e.target.value)}>
                <option value="">—</option>
                {mockDeviceBrands.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Модель</label>
              <input className="w-full border rounded px-2 py-1.5 text-sm mt-1 bg-background" value={form.model} onChange={e => update('model', e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Тип заказа</label>
              <select className="w-full border rounded px-2 py-1.5 text-sm mt-1 bg-background" value={form.order_type} onChange={e => update('order_type', e.target.value)}>
                <option>Впервые</option><option>Повторный</option><option>Гарантийный</option><option>Сервисный Центр</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Неисправность *</label>
            <textarea className={`w-full border rounded px-2 py-1.5 text-sm mt-1 bg-background ${errors.failure ? 'border-destructive' : ''}`} rows={3} value={form.failure} onChange={e => update('failure', e.target.value)} />
            {errors.failure && <span className="text-[10px] text-destructive">{errors.failure}</span>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-muted-foreground">Мастер</label>
              <select className="w-full border rounded px-2 py-1.5 text-sm mt-1 bg-background" value={form.engineer_id} onChange={e => update('engineer_id', e.target.value)}>
                <option value="">Не назначен</option>
                {mockUsers.filter(u => u.roles.includes('engineer')).map(u => <option key={u.id} value={u.id}>{u.full_name}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Рекламный источник</label>
              <select className="w-full border rounded px-2 py-1.5 text-sm mt-1 bg-background" value={form.ad_source} onChange={e => update('ad_source', e.target.value)}>
                <option value="">—</option>
                {mockAdSources.map(a => <option key={a.id} value={a.name}>{a.name}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Примечания</label>
            <textarea className="w-full border rounded px-2 py-1.5 text-sm mt-1 bg-background" rows={2} value={form.notes} onChange={e => update('notes', e.target.value)} />
          </div>
        </div>
        <div className="flex justify-end gap-2 p-4 border-t">
          <button onClick={onClose} className="border px-4 py-1.5 rounded text-sm hover:bg-muted">Отмена</button>
          <button onClick={handleSubmit} className="btn-create">Создать заказ</button>
        </div>
      </div>
    </div>
  );
}
