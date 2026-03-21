import React, { useState } from 'react';
import { getTransactions, getCashboxes } from '@/hooks/useOrdersStore';
import { useForceUpdate } from '@/hooks/useForceUpdate';
import { Search, ArrowUp, ArrowDown, ArrowLeftRight, X } from 'lucide-react';

export default function Transactions() {
  const forceUpdate = useForceUpdate();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [selectedTx, setSelectedTx] = useState<string | null>(null);

  const transactions = getTransactions();
  const cashboxes = getCashboxes();

  const filtered = transactions.filter(t => {
    if (typeFilter !== 'all' && t.type !== typeFilter) return false;
    if (search) {
      const s = search.toLowerCase();
      return t.article.toLowerCase().includes(s) || (t.counterparty_name || '').toLowerCase().includes(s) || t.responsible_name.toLowerCase().includes(s) || (t.description || '').toLowerCase().includes(s);
    }
    return true;
  });

  const getCashboxName = (id: string) => cashboxes.find(c => c.id === id)?.name || '';
  const selectedTransaction = selectedTx ? transactions.find(t => t.id === selectedTx) : null;

  return (
    <div className="flex gap-4">
      <div className={`${selectedTransaction ? 'flex-1' : 'w-full'} min-w-0`}>
        <h1 className="page-header mb-4">Транзакции</h1>
        <div className="filter-bar mb-4">
          <div className="flex items-center gap-1 border rounded-md px-2 py-1 bg-card">
            <Search size={14} className="text-muted-foreground" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Поиск..." className="search-input border-0 p-0" />
          </div>
          {[
            { key: 'all', label: 'Все' },
            { key: 'income', label: 'Приход' },
            { key: 'expense', label: 'Расход' },
            { key: 'transfer', label: 'Перевод' },
          ].map(tab => (
            <button key={tab.key} onClick={() => setTypeFilter(tab.key)} className={`text-sm px-2 py-1 ${typeFilter === tab.key ? 'tab-active' : 'tab-inactive'}`}>
              {tab.label} {tab.key !== 'all' && <span className="text-xs ml-1">{transactions.filter(t => t.type === tab.key).length}</span>}
            </button>
          ))}
        </div>

        <div className="border rounded-lg overflow-hidden bg-card">
          <table className="enterprise-table">
            <thead>
              <tr><th>Тип</th><th>Касса</th><th>Статья</th><th>Контрагент</th><th>Сумма</th><th>Ответственный</th><th>Описание</th><th>Дата</th></tr>
            </thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.id} className={`cursor-pointer ${selectedTx === t.id ? 'bg-primary/5' : ''}`} onClick={() => setSelectedTx(t.id)}>
                  <td>
                    {t.type === 'income' && <span className="flex items-center gap-1 text-xs text-success"><ArrowDown size={12} /> Приход</span>}
                    {t.type === 'expense' && <span className="flex items-center gap-1 text-xs text-destructive"><ArrowUp size={12} /> Расход</span>}
                    {t.type === 'transfer' && <span className="flex items-center gap-1 text-xs text-primary"><ArrowLeftRight size={12} /> Перевод</span>}
                  </td>
                  <td className="text-xs">{getCashboxName(t.cashbox_id)}</td>
                  <td className="text-xs">{t.article}</td>
                  <td className="text-xs">{t.counterparty_name || '—'}</td>
                  <td className={`text-xs font-mono font-medium ${t.type === 'income' ? 'text-success' : t.type === 'expense' ? 'text-destructive' : ''}`}>
                    {t.type === 'income' ? '+' : t.type === 'expense' ? '-' : ''}{t.amount.toLocaleString('ru-RU')} ₽
                  </td>
                  <td className="text-xs">{t.responsible_name}</td>
                  <td className="text-xs text-muted-foreground">{t.description || ''}</td>
                  <td className="text-xs text-muted-foreground whitespace-nowrap">{new Date(t.created_at).toLocaleString('ru-RU')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transaction detail panel */}
      {selectedTransaction && (
        <div className="w-[320px] card-widget flex-shrink-0">
          <div className="flex items-center justify-between mb-3">
            <span className="font-semibold text-sm">Транзакция</span>
            <button onClick={() => setSelectedTx(null)}><X size={16} /></button>
          </div>
          <div className="space-y-2 text-xs">
            <div><span className="text-muted-foreground">Тип:</span> {selectedTransaction.type === 'income' ? 'Приход' : selectedTransaction.type === 'expense' ? 'Расход' : 'Перевод'}</div>
            <div><span className="text-muted-foreground">Касса:</span> {getCashboxName(selectedTransaction.cashbox_id)}</div>
            <div><span className="text-muted-foreground">Статья:</span> {selectedTransaction.article}</div>
            <div><span className="text-muted-foreground">Сумма:</span> <span className="font-mono font-medium">{selectedTransaction.amount.toLocaleString('ru-RU')} ₽</span></div>
            {selectedTransaction.counterparty_name && <div><span className="text-muted-foreground">Контрагент:</span> {selectedTransaction.counterparty_name}</div>}
            <div><span className="text-muted-foreground">Ответственный:</span> {selectedTransaction.responsible_name}</div>
            {selectedTransaction.description && <div><span className="text-muted-foreground">Описание:</span> {selectedTransaction.description}</div>}
            <div><span className="text-muted-foreground">Дата:</span> {new Date(selectedTransaction.created_at).toLocaleString('ru-RU')}</div>
          </div>
        </div>
      )}
    </div>
  );
}
