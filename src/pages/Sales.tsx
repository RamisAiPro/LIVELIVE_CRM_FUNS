import React, { useState, useMemo } from 'react';
import { mockProducts, mockCounterparties } from '@/data/mock-data';
import { useAuth } from '@/contexts/AuthContext';
import { addSaleTransaction, getCashboxes } from '@/hooks/useOrdersStore';
import { useForceUpdate } from '@/hooks/useForceUpdate';
import { Search, Filter, ShoppingCart, UserPlus, X, Plus, Minus, Check } from 'lucide-react';
import { toast } from 'sonner';

type SalesTab = 'all' | 'products' | 'services' | 'in_stock';

interface CartItem {
  product_id: string;
  name: string;
  quantity: number;
  price: number;
  max_qty: number;
}

export default function Sales() {
  const { currentUser } = useAuth();
  const forceUpdate = useForceUpdate();
  const [activeTab, setActiveTab] = useState<SalesTab>('all');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [counterpartySearch, setCpSearch] = useState('');
  const [selectedCp, setSelectedCp] = useState<string>('');
  const [showPayment, setShowPayment] = useState(false);
  const [payMethod, setPayMethod] = useState('cash');

  const tabs: { key: SalesTab; label: string }[] = [
    { key: 'all', label: 'Всё' },
    { key: 'products', label: 'Товары' },
    { key: 'services', label: 'Работы' },
    { key: 'in_stock', label: 'Есть на складе' },
  ];

  const filtered = useMemo(() => {
    let list = mockProducts;
    if (activeTab === 'products') list = list.filter(p => !p.is_service);
    if (activeTab === 'services') list = list.filter(p => p.is_service);
    if (activeTab === 'in_stock') list = list.filter(p => p.quantity > 0);
    if (search) {
      const s = search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(s) || p.code.includes(s));
    }
    return list;
  }, [activeTab, search]);

  const addToCart = (p: typeof mockProducts[0]) => {
    setCart(prev => {
      const existing = prev.find(c => c.product_id === p.id);
      if (existing) return prev.map(c => c.product_id === p.id ? { ...c, quantity: c.quantity + 1 } : c);
      return [...prev, { product_id: p.id, name: p.name, quantity: 1, price: p.price, max_qty: p.quantity }];
    });
  };

  const updateQty = (productId: string, delta: number) => {
    setCart(prev => prev.map(c => {
      if (c.product_id !== productId) return c;
      const newQty = Math.max(1, c.quantity + delta);
      return { ...c, quantity: newQty };
    }));
  };

  const updatePrice = (productId: string, newPrice: number) => {
    setCart(prev => prev.map(c => c.product_id === productId ? { ...c, price: newPrice } : c));
  };

  const removeFromCart = (productId: string) => setCart(prev => prev.filter(c => c.product_id !== productId));
  const cartTotal = cart.reduce((s, c) => s + c.price * c.quantity, 0);

  const cpMatches = counterpartySearch ? mockCounterparties.filter(cp => cp.name.toLowerCase().includes(counterpartySearch.toLowerCase()) || (cp.phone || '').includes(counterpartySearch)) : [];
  const selectedCpObj = mockCounterparties.find(c => c.id === selectedCp);

  const completeSale = () => {
    if (cart.length === 0) return;
    const cashboxes = getCashboxes();
    addSaleTransaction(cartTotal, cashboxes[0]?.id || 'cb-1', selectedCpObj?.name || '', currentUser.full_name);
    setCart([]);
    setSelectedCp('');
    setCpSearch('');
    setShowPayment(false);
    forceUpdate();
    toast.success(`Продажа на ${cartTotal.toFixed(2)} ₽ завершена`);
  };

  return (
    <div className="flex gap-4 h-full">
      <div className="flex-1 min-w-0">
        <h1 className="page-header mb-4">Продажи</h1>
        <div className="filter-bar mb-4">
          <div className="flex items-center gap-1 border rounded-md px-2 py-1 bg-card">
            <Search size={14} className="text-muted-foreground" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Поиск..." className="search-input border-0 p-0" />
          </div>
          {tabs.map(tab => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)} className={`text-sm px-2 py-1 ${activeTab === tab.key ? 'tab-active' : 'tab-inactive'}`}>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="border rounded-lg overflow-hidden bg-card">
          <table className="enterprise-table">
            <thead>
              <tr>
                <th>Наименований - {filtered.length} ↓</th>
                <th>Кол-во</th>
                <th>Другие локации</th>
                <th>Цена</th>
                <th className="w-8"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td><div className="text-xs">{p.name}</div><div className="text-[10px] text-muted-foreground">Код: {p.code} · {p.category}</div></td>
                  <td className="text-xs font-mono">{p.quantity}</td>
                  <td className="text-xs font-mono">{p.other_locations_qty}</td>
                  <td className="text-xs font-mono">{p.price > 0 ? p.price.toFixed(2) : ''}</td>
                  <td><button onClick={() => addToCart(p)} className="text-primary hover:bg-primary/10 rounded p-1"><Plus size={14} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right check panel */}
      <div className="w-[300px] flex-shrink-0">
        <div className="card-widget h-full flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium flex items-center gap-1"><ShoppingCart size={14} /> Чек</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-1 mb-3">
            {cart.length === 0 && <div className="text-xs text-muted-foreground text-center py-4">Добавьте товар или работу</div>}
            {cart.map(item => (
              <div key={item.product_id} className="border rounded p-2 text-xs space-y-1">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0 truncate font-medium">{item.name}</div>
                  <button onClick={() => removeFromCart(item.product_id)}><X size={12} className="text-destructive" /></button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <button onClick={() => updateQty(item.product_id, -1)} className="w-5 h-5 border rounded flex items-center justify-center hover:bg-muted"><Minus size={10} /></button>
                    <span className="font-mono w-8 text-center">{item.quantity}</span>
                    <button onClick={() => updateQty(item.product_id, 1)} className="w-5 h-5 border rounded flex items-center justify-center hover:bg-muted"><Plus size={10} /></button>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-muted-foreground">×</span>
                    <input type="number" value={item.price} onChange={e => updatePrice(item.product_id, parseFloat(e.target.value) || 0)} className="w-16 border rounded px-1 py-0.5 text-xs font-mono text-right bg-background" />
                  </div>
                  <span className="font-mono font-medium">{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t pt-3 space-y-2">
            {/* Counterparty */}
            <div className="relative">
              <div className="flex items-center gap-2">
                <UserPlus size={14} className="text-muted-foreground" />
                {selectedCpObj ? (
                  <div className="flex items-center gap-1 flex-1 text-xs">
                    <span className="font-medium">{selectedCpObj.name}</span>
                    <button onClick={() => { setSelectedCp(''); setCpSearch(''); }}><X size={10} /></button>
                  </div>
                ) : (
                  <input value={counterpartySearch} onChange={e => setCpSearch(e.target.value)} placeholder="Контрагент" className="search-input text-xs flex-1" />
                )}
              </div>
              {cpMatches.length > 0 && !selectedCp && counterpartySearch && (
                <div className="absolute left-0 right-0 top-8 bg-popover border rounded shadow-lg z-10 max-h-32 overflow-y-auto">
                  {cpMatches.map(cp => (
                    <div key={cp.id} className="px-2 py-1 text-xs hover:bg-muted cursor-pointer" onClick={() => { setSelectedCp(cp.id); setCpSearch(''); }}>
                      {cp.name} — {cp.phone}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="text-right">
              <div className="text-2xl font-bold font-mono text-foreground">{cartTotal.toFixed(2)} ₽</div>
            </div>
            <button onClick={() => setShowPayment(true)} className="btn-create w-full justify-center" disabled={cart.length === 0}>
              Оплата
            </button>
          </div>
        </div>
      </div>

      {/* Payment modal */}
      {showPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-foreground/20" onClick={() => setShowPayment(false)} />
          <div className="relative bg-card rounded-lg shadow-2xl w-[400px] p-5">
            <h3 className="font-semibold mb-4">Оплата</h3>
            <div className="space-y-3">
              <div className="text-center">
                <div className="text-3xl font-bold font-mono">{cartTotal.toFixed(2)} ₽</div>
                <div className="text-xs text-muted-foreground mt-1">{cart.length} позиций</div>
              </div>
              <div>
                <label className="text-xs text-muted-foreground">Способ оплаты</label>
                <div className="flex gap-2 mt-1">
                  {['cash', 'card', 'transfer'].map(m => (
                    <button key={m} onClick={() => setPayMethod(m)} className={`flex-1 border rounded px-3 py-2 text-xs ${payMethod === m ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}`}>
                      {m === 'cash' ? 'Наличные' : m === 'card' ? 'Карта' : 'Перевод'}
                    </button>
                  ))}
                </div>
              </div>
              {selectedCpObj && <div className="text-xs"><span className="text-muted-foreground">Клиент:</span> {selectedCpObj.name}</div>}
              <div className="flex gap-2 justify-end">
                <button onClick={() => setShowPayment(false)} className="border px-4 py-2 rounded text-sm hover:bg-muted">Отмена</button>
                <button onClick={completeSale} className="bg-success text-white px-4 py-2 rounded text-sm hover:opacity-90 flex items-center gap-1"><Check size={14} /> Завершить продажу</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
