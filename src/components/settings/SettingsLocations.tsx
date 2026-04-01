import React, { useState, useRef, useEffect, useCallback } from 'react';
import { mockLocations, mockUsers } from '@/data/mock-data';
import { Plus, X, GripVertical, Pipette } from 'lucide-react';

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

/* ─── Color Picker Component (matches screenshot) ─── */
function ColorPicker({ value, onChange }: { value: string; onChange: (c: string) => void }) {
  const [open, setOpen] = useState(false);
  const [hue, setHue] = useState(160);
  const [sat, setSat] = useState(75);
  const [light, setLight] = useState(50);
  const paletteRef = useRef<HTMLCanvasElement>(null);
  const hueRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Sync from external hex on mount
  useEffect(() => {
    const r = parseInt(value.slice(1, 3), 16) / 255;
    const g = parseInt(value.slice(3, 5), 16) / 255;
    const b = parseInt(value.slice(5, 7), 16) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0;
    const l = (max + min) / 2;
    const d = max - min;
    const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
    if (d !== 0) {
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
      else if (max === g) h = ((b - r) / d + 2) * 60;
      else h = ((r - g) / d + 4) * 60;
    }
    setHue(Math.round(h));
    setSat(Math.round(s * 100));
    setLight(Math.round(l * 100));
  }, []);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  // Draw palette (saturation-lightness)
  useEffect(() => {
    if (!open) return;
    const c = paletteRef.current;
    if (!c) return;
    const ctx = c.getContext('2d')!;
    const w = c.width, h = c.height;
    for (let x = 0; x < w; x++) {
      for (let y = 0; y < h; y++) {
        const s = (x / w) * 100;
        const l = 100 - (y / h) * 100;
        ctx.fillStyle = `hsl(${hue}, ${s}%, ${l}%)`;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }, [open, hue]);

  // Draw hue bar
  useEffect(() => {
    if (!open) return;
    const c = hueRef.current;
    if (!c) return;
    const ctx = c.getContext('2d')!;
    const w = c.width;
    for (let x = 0; x < w; x++) {
      ctx.fillStyle = `hsl(${(x / w) * 360}, 100%, 50%)`;
      ctx.fillRect(x, 0, 1, c.height);
    }
  }, [open]);

  const hslToHex = useCallback((h: number, s: number, l: number) => {
    s /= 100; l /= 100;
    const k = (n: number) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) => l - a * Math.max(Math.min(k(n) - 3, 9 - k(n), 1), -1);
    const toHex = (v: number) => Math.round(v * 255).toString(16).padStart(2, '0');
    return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`;
  }, []);

  const applyColor = useCallback((h: number, s: number, l: number) => {
    setHue(h); setSat(s); setLight(l);
    onChange(hslToHex(h, s, l));
  }, [onChange, hslToHex]);

  const handlePaletteClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const s = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const l = Math.round(100 - ((e.clientY - rect.top) / rect.height) * 100);
    applyColor(hue, Math.max(0, Math.min(100, s)), Math.max(0, Math.min(100, l)));
  };

  const handleHueClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const h = Math.round(((e.clientX - rect.left) / rect.width) * 360);
    applyColor(Math.max(0, Math.min(360, h)), sat, light);
  };

  const rgb = (() => {
    const hex = hslToHex(hue, sat, light);
    return {
      r: parseInt(hex.slice(1, 3), 16),
      g: parseInt(hex.slice(3, 5), 16),
      b: parseInt(hex.slice(5, 7), 16),
    };
  })();

  return (
    <div className="relative" ref={wrapRef}>
      <div className="flex items-center gap-1">
        <div
          className="w-10 h-8 rounded border cursor-pointer"
          style={{ backgroundColor: value }}
          onClick={() => setOpen(!open)}
        />
        <input
          className="w-[72px] border rounded px-2 py-1.5 text-xs bg-background font-mono"
          value={value}
          onChange={e => {
            if (/^#[0-9a-fA-F]{6}$/.test(e.target.value)) onChange(e.target.value);
            else onChange(e.target.value);
          }}
        />
      </div>
      {open && (
        <div className="absolute top-10 left-0 z-50 bg-popover border rounded-lg shadow-xl p-3 space-y-2" style={{ width: 240 }}>
          {/* Palette */}
          <canvas
            ref={paletteRef}
            width={210}
            height={130}
            className="w-full h-[130px] rounded cursor-crosshair"
            onClick={handlePaletteClick}
          />
          {/* Hue + preview row */}
          <div className="flex items-center gap-2">
            <Pipette size={14} className="text-muted-foreground flex-shrink-0" />
            <div
              className="w-7 h-7 rounded-full border flex-shrink-0"
              style={{ backgroundColor: value }}
            />
            <canvas
              ref={hueRef}
              width={160}
              height={12}
              className="flex-1 h-3 rounded cursor-pointer"
              onClick={handleHueClick}
            />
          </div>
          {/* RGB inputs */}
          <div className="flex items-center gap-1 text-xs">
            <div className="flex-1">
              <input
                className="w-full border rounded px-1.5 py-1 text-center bg-background"
                value={rgb.r}
                readOnly
              />
              <div className="text-center text-[10px] text-muted-foreground mt-0.5">R</div>
            </div>
            <div className="flex-1">
              <input
                className="w-full border rounded px-1.5 py-1 text-center bg-background"
                value={rgb.g}
                readOnly
              />
              <div className="text-center text-[10px] text-muted-foreground mt-0.5">G</div>
            </div>
            <div className="flex-1">
              <input
                className="w-full border rounded px-1.5 py-1 text-center bg-background"
                value={rgb.b}
                readOnly
              />
              <div className="text-center text-[10px] text-muted-foreground mt-0.5">B</div>
            </div>
            <div className="text-muted-foreground ml-1">°</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function SettingsLocations() {
  const [locations, setLocations] = useState<LocationItem[]>(initialLocations);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newColor, setNewColor] = useState('#2db499');
  const [newAddress, setNewAddress] = useState('');

  const selected = locations.find(l => l.id === selectedId) ?? null;

  const updateLocation = (id: string, updates: Partial<LocationItem>) => {
    setLocations(prev => prev.map(l => l.id === id ? { ...l, ...updates } : l));
  };

  const handleCreate = () => {
    if (!newName.trim()) return;
    const loc: LocationItem = {
      id: `loc-${Date.now()}`,
      name: newName.trim(),
      phone: newPhone.trim(),
      address: newAddress.trim(),
      color: newColor,
      is_active: true,
    };
    setLocations(prev => [...prev, loc]);
    setNewName('');
    setNewPhone('');
    setNewColor('#2db499');
    setNewAddress('');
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
          <div className="border rounded-lg p-5 mb-4 bg-card max-w-lg space-y-4">
            <h3 className="text-base font-semibold">Новая локация</h3>

            {/* Name (city) */}
            <div>
              <label className="text-xs text-muted-foreground">Название (город)</label>
              <input
                className="w-full border rounded px-3 py-2 text-sm bg-background mt-1"
                placeholder="Например: Краснодар"
                value={newName}
                onChange={e => setNewName(e.target.value)}
              />
            </div>

            {/* Phone + Color */}
            <div className="grid grid-cols-[1fr_auto] gap-3">
              <div>
                <label className="text-xs text-muted-foreground">Телефон</label>
                <input
                  className="w-full border rounded px-3 py-2 text-sm bg-background mt-1"
                  placeholder="+7 (XXX) XXX-XX-XX"
                  value={newPhone}
                  onChange={e => setNewPhone(e.target.value)}
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground">Цвет</label>
                <div className="mt-1">
                  <ColorPicker value={newColor} onChange={setNewColor} />
                </div>
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="text-xs text-muted-foreground">Адрес</label>
              <input
                className="w-full border rounded px-3 py-2 text-sm bg-background mt-1"
                placeholder="Введите адрес"
                value={newAddress}
                onChange={e => setNewAddress(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleCreate()}
              />
            </div>

            <div className="flex gap-2 pt-1">
              <button onClick={handleCreate} className="bg-primary text-primary-foreground px-5 py-2 rounded text-sm font-medium hover:bg-primary/90">Создать</button>
              <button onClick={() => { setShowCreate(false); setNewName(''); setNewPhone(''); setNewColor('#2db499'); setNewAddress(''); }} className="border px-5 py-2 rounded text-sm hover:bg-muted">Отмена</button>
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
              <div className="mt-1">
                <ColorPicker value={selected.color} onChange={c => updateLocation(selected.id, { color: c })} />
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
