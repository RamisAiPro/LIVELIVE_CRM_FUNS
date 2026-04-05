import React, { useState } from 'react';
import { mockLocations, mockUsers } from '@/data/mock-data';
import { Plus, X, GripVertical } from 'lucide-react';

interface LocationItem {
  id: string;
  name: string;
  phone: string;
  address: string;
  color: string;
  is_active: boolean;
}

const PRESET_COLORS = ['#FF0000', '#000000', '#2196F3', '#4CAF50', '#FF9800', '#9C27B0', '#795548', '#607D8B'];

const initialLocations: LocationItem[] = [
  { id: 'loc-1', name: 'Краснодар', phone: '+7 (918) 884-84-92', address: 'ул. Красная, 15', color: '#FF0000', is_active: true },
  { id: 'loc-2', name: 'Ставрополь', phone: '+7 (988) 863-84-44', address: 'ул. Ставропольская, 100', color: '#000000', is_active: true },
  { id: 'loc-3', name: 'Симферополь', phone: '', address: '', color: '#2196F3', is_active: true },
  { id: 'loc-4', name: 'Екатеринбург', phone: '+79876543210', address: 'Тест', color: '#FF0000', is_active: true },
];

export default function SettingsLocations() {
  const [locations, setLocations] = useState<LocationItem[]>(initialLocations);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');

  const selected = locations.find(l => l.id === selectedId) ?? null;

  const updateLocation = (id: string, updates: Partial<LocationItem>) => {
    setLocations(prev => prev.map(l => l.id === id ? { ...l, ...updates } : l));
  };

  const handleCreate = () => {
    if (!newName.trim()) return;
    const loc: LocationItem = {
      id: `loc-${Date.now()}`,
      name: newName.trim(),
      phone: '',
      address: '',
      color: PRESET_COLORS[locations.length % PRESET_COLORS.length],
      is_active: true,
    };
    setLocations(prev => [...prev, loc]);
    setNewName('');
    setShowCreate(false);
    setSelectedId(loc.id);
  };

  return (
    <div className="flex h-full">
      {/* Main content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => setShowCreate(true)}
            className="flex items-center gap-1.5 bg-primary text-primary-foreground px-3 py-1.5 rounded text-sm font-medium hover:bg-primary/90"
          >
            <Plus size={14} /> Создать
          </button>
          <span className="text-xs text-muted-foreground">
            Подробнее в <span className="text-primary cursor-pointer">базе знаний</span>
          </span>
        </div>

        {showCreate && (
          <div className="border rounded-lg p-4 mb-4 bg-card max-w-sm space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">Новая локация</h3>
              <button onClick={() => setShowCreate(false)}><X size={16} className="text-muted-foreground" /></button>
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Название</label>
              <input
                className="w-full border rounded px-3 py-1.5 text-sm bg-background mt-1"
                placeholder="Название локации"
                value={newName}
                onChange={e => setNewName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleCreate()}
              />
            </div>
            <div className="flex gap-2">
              <button onClick={handleCreate} className="bg-primary text-primary-foreground px-4 py-1.5 rounded text-sm font-medium">Создать</button>
              <button onClick={() => setShowCreate(false)} className="border px-4 py-1.5 rounded text-sm">Отмена</button>
            </div>
          </div>
        )}

        {/* Locations table */}
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left text-xs text-muted-foreground">
              <th className="py-2 px-2 w-8"></th>
              <th className="py-2 px-2">Цвет / Название</th>
              <th className="py-2 px-2">Телефоны</th>
              <th className="py-2 px-2">Адрес</th>
            </tr>
          </thead>
          <tbody>
            {locations.map(loc => (
              <tr
                key={loc.id}
                onClick={() => setSelectedId(loc.id === selectedId ? null : loc.id)}
                className={`border-b cursor-pointer transition-colors ${
                  selectedId === loc.id ? 'bg-muted/60' : 'hover:bg-muted/30'
                }`}
              >
                <td className="py-2 px-2 text-muted-foreground"><GripVertical size={14} /></td>
                <td className="py-2 px-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full inline-block flex-shrink-0"
                      style={{ backgroundColor: loc.color }}
                    />
                    <span className="font-medium">{loc.name}</span>
                  </div>
                </td>
                <td className="py-2 px-2 text-muted-foreground">{loc.phone || '—'}</td>
                <td className="py-2 px-2 text-muted-foreground">{loc.address || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Right panel — location details */}
      {selected && (
        <div className="w-[320px] min-w-[320px] border-l bg-card overflow-y-auto p-4 space-y-4">
          {/* Name */}
          <input
            className="w-full border rounded px-3 py-2 text-sm bg-background font-medium"
            value={selected.name}
            onChange={e => updateLocation(selected.id, { name: e.target.value })}
          />

          {/* Phone + Color row */}
          <div className="grid grid-cols-[1fr_auto] gap-2">
            <div>
              <label className="text-xs text-muted-foreground">Телефоны</label>
              <div className="flex items-center gap-1 mt-1">
                <input
                  className="w-full border rounded px-3 py-1.5 text-sm bg-background"
                  value={selected.phone}
                  onChange={e => updateLocation(selected.id, { phone: e.target.value })}
                  placeholder="+7 (___) ___-__-__"
                />
                <button className="border rounded px-2 py-1.5 text-sm text-muted-foreground hover:bg-muted">+</button>
              </div>
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Цвет</label>
              <div className="flex items-center gap-1 mt-1">
                <input
                  type="color"
                  value={selected.color}
                  onChange={e => updateLocation(selected.id, { color: e.target.value })}
                  className="w-8 h-8 border rounded cursor-pointer p-0"
                />
                <input
                  className="w-[72px] border rounded px-2 py-1.5 text-xs bg-background font-mono"
                  value={selected.color}
                  onChange={e => updateLocation(selected.id, { color: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="text-xs text-muted-foreground">Адрес</label>
            <input
              className="w-full border rounded px-3 py-1.5 text-sm bg-background mt-1"
              value={selected.address}
              onChange={e => updateLocation(selected.id, { address: e.target.value })}
              placeholder="Введите адрес"
            />
          </div>

          {/* Add custom field */}
          <button className="w-full border-2 border-dashed rounded-lg py-3 text-sm text-primary hover:bg-primary/5 transition-colors">
            Добавить своё поле
          </button>

          {/* Collapsible sections */}
          <details className="border-t pt-3">
            <summary className="text-sm font-medium cursor-pointer">Источник минимального остатка</summary>
            <div className="mt-2 text-xs text-muted-foreground">Настройки минимального остатка</div>
          </details>

          <details open className="border-t pt-3">
            <summary className="text-sm font-medium cursor-pointer">Источник цен</summary>
            <div className="mt-2 text-xs text-muted-foreground">Настройки ценообразования</div>
          </details>

          <details className="border-t pt-3">
            <summary className="text-sm font-medium cursor-pointer">Нумерация и маска документов</summary>
            <div className="mt-2 text-xs text-muted-foreground">Настройки нумерации</div>
          </details>

          <details open className="border-t pt-3">
            <summary className="text-sm font-medium cursor-pointer">Доступ сотрудникам</summary>
            <div className="mt-2 space-y-2">
              {mockUsers.map(user => (
                <label key={user.id} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked={false}
                    className="rounded border-muted-foreground"
                  />
                  {user.full_name}
                </label>
              ))}
            </div>
          </details>
        </div>
      )}
    </div>
  );
}
