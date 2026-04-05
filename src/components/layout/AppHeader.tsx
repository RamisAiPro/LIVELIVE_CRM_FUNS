import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Search, Building2, X, User, Settings } from 'lucide-react';
import { mockUsers, mockCounterparties, mockProducts } from '@/data/mock-data';
import { getOrders } from '@/hooks/useOrdersStore';
import { ROLE_LABELS } from '@/types';
import AppearanceModal from './AppearanceModal';

export default function AppHeader() {
  const { currentUser, organization, locations, currentLocationId, setCurrentLocationId, switchUser, permissions } = useAuth();
  const navigate = useNavigate();
  const [globalSearch, setGlobalSearch] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showAppearance, setShowAppearance] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setShowResults(false);
      if (userRef.current && !userRef.current.contains(e.target as Node)) setShowUserMenu(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const results = useMemo(() => {
    if (!globalSearch || globalSearch.length < 2) return { orders: [], counterparties: [], products: [] };
    const s = globalSearch.toLowerCase();
    const orders = getOrders().filter(o =>
      o.order_number.toLowerCase().includes(s) ||
      o.counterparty_name.toLowerCase().includes(s) ||
      o.counterparty_phone.includes(s) ||
      o.device_type.toLowerCase().includes(s) ||
      o.failure_description.toLowerCase().includes(s)
    ).slice(0, 5);
    const counterparties = mockCounterparties.filter(c =>
      c.name.toLowerCase().includes(s) || (c.phone || '').includes(s)
    ).slice(0, 5);
    const products = mockProducts.filter(p =>
      p.name.toLowerCase().includes(s) || p.code.includes(s)
    ).slice(0, 5);
    return { orders, counterparties, products };
  }, [globalSearch]);

  const hasResults = results.orders.length > 0 || results.counterparties.length > 0 || results.products.length > 0;

  const handleSelect = (type: string) => {
    setGlobalSearch('');
    setShowResults(false);
    if (type === 'orders') navigate('/orders');
    if (type === 'counterparties') navigate('/counterparties');
    if (type === 'products') navigate('/sales');
  };

  return (
    <>
      <header className="h-12 border-b bg-card flex items-center px-2 md:px-4 gap-2 md:gap-4 shrink-0">
        {/* Search */}
        <div className="relative flex-1 max-w-md" ref={searchRef}>
          <div className="flex items-center gap-2 border rounded-md px-2 py-1 bg-background">
            <Search size={14} className="text-muted-foreground" />
            <input
              type="text"
              placeholder="Поиск..."
              value={globalSearch}
              onChange={e => { setGlobalSearch(e.target.value); setShowResults(true); }}
              onFocus={() => setShowResults(true)}
              className="bg-transparent text-sm outline-none flex-1 min-w-0"
            />
            {globalSearch && (
              <button onClick={() => { setGlobalSearch(''); setShowResults(false); }}>
                <X size={12} className="text-muted-foreground" />
              </button>
            )}
          </div>
          {showResults && globalSearch.length >= 2 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-popover border rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto">
              {!hasResults && <div className="px-3 py-4 text-xs text-muted-foreground text-center">Ничего не найдено</div>}
              {results.orders.length > 0 && (
                <div>
                  <div className="px-3 py-1.5 text-[10px] font-semibold text-muted-foreground uppercase bg-muted/50">Заказы</div>
                  {results.orders.map(o => (
                    <div key={o.id} onClick={() => handleSelect('orders')} className="px-3 py-1.5 text-xs hover:bg-muted cursor-pointer flex justify-between">
                      <span className="font-mono">{o.order_number}</span>
                      <span className="text-muted-foreground">{o.counterparty_name} — {o.device_type}</span>
                    </div>
                  ))}
                </div>
              )}
              {results.counterparties.length > 0 && (
                <div>
                  <div className="px-3 py-1.5 text-[10px] font-semibold text-muted-foreground uppercase bg-muted/50">Контрагенты</div>
                  {results.counterparties.map(c => (
                    <div key={c.id} onClick={() => handleSelect('counterparties')} className="px-3 py-1.5 text-xs hover:bg-muted cursor-pointer flex justify-between">
                      <span>{c.name}</span>
                      <span className="text-muted-foreground font-mono">{c.phone}</span>
                    </div>
                  ))}
                </div>
              )}
              {results.products.length > 0 && (
                <div>
                  <div className="px-3 py-1.5 text-[10px] font-semibold text-muted-foreground uppercase bg-muted/50">Товары</div>
                  {results.products.map(p => (
                    <div key={p.id} onClick={() => handleSelect('products')} className="px-3 py-1.5 text-xs hover:bg-muted cursor-pointer flex justify-between">
                      <span>{p.name}</span>
                      <span className="text-muted-foreground font-mono">{p.price > 0 ? `${p.price} ₽` : ''}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Org */}
        <div className="hidden md:flex items-center gap-1 text-sm text-muted-foreground ml-auto">
          <Building2 size={14} />
          <span className="font-medium text-foreground">{organization.name}</span>
        </div>

        {/* Location */}
        <select
          value={currentLocationId}
          onChange={e => setCurrentLocationId(e.target.value)}
          className="text-xs md:text-sm border rounded px-1.5 md:px-2 py-1 bg-background max-w-[120px] md:max-w-none"
        >
          <option value="all">Все локации</option>
          {locations.map(l => (
            <option key={l.id} value={l.id}>{l.name}</option>
          ))}
        </select>

        {/* User switcher (dev) */}
        <select
          value={currentUser.id}
          onChange={e => switchUser(e.target.value)}
          className="hidden lg:block text-sm border rounded px-2 py-1 bg-background"
        >
          {mockUsers.map(u => (
            <option key={u.id} value={u.id}>{u.full_name} ({u.roles.map(r => ROLE_LABELS[r]).join(', ')})</option>
          ))}
        </select>

        {/* User avatar with hover dropdown */}
        <div
          ref={userRef}
          className="relative"
          onMouseEnter={() => setShowUserMenu(true)}
          onMouseLeave={() => setShowUserMenu(false)}
        >
          <button className="flex items-center gap-1.5 px-2 py-1 rounded hover:bg-muted text-sm">
            <User size={16} className="text-muted-foreground" />
            <span className="hidden sm:inline text-foreground">{currentUser.full_name}</span>
          </button>

          {showUserMenu && (
            <div className="absolute right-0 top-full mt-0 bg-popover border rounded-lg shadow-lg z-50 min-w-[160px] py-1">
              <div className="px-3 py-1.5 text-xs text-muted-foreground border-b">{currentUser.email || 'user@crm.com'}</div>
              <button
                onClick={() => { setShowUserMenu(false); setShowAppearance(true); }}
                className="w-full text-left px-3 py-2 text-sm hover:bg-muted flex items-center gap-2"
              >
                Интерфейс
              </button>
              {permissions.can_manage_settings && (
                <button
                  onClick={() => { setShowUserMenu(false); navigate('/settings'); }}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-muted flex items-center gap-2"
                >
                  <Settings size={14} /> Настройки
                </button>
              )}
              <button
                onClick={() => { setShowUserMenu(false); }}
                className="w-full text-left px-3 py-2 text-sm hover:bg-muted text-destructive"
              >
                Выход
              </button>
            </div>
          )}
        </div>
      </header>

      {showAppearance && <AppearanceModal onClose={() => setShowAppearance(false)} />}
    </>
  );
}
