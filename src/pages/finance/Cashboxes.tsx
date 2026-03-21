import React, { useState } from 'react';
import { mockKkmDevices } from '@/data/mock-data';
import { getCashboxes, addCashOperation } from '@/hooks/useOrdersStore';
import { mockTransactionArticles, mockUsers } from '@/data/mock-data';
import { useAuth } from '@/contexts/AuthContext';
import { useForceUpdate } from '@/hooks/useForceUpdate';
import { Home, ArrowUp, ArrowDown, ArrowLeftRight, X } from 'lucide-react';
import { toast } from 'sonner';

type ModalType = 'deposit' | 'withdraw' | 'transfer' | null;

export default function Cashboxes() {
  const { currentUser } = useAuth();
  const forceUpdate = useForceUpdate();
  const [modal, setModal] = useState<ModalType>(null);
  const [modalCashbox, setModalCashbox] = useState<string>('');
  const [amount, setAmount] = useState('');
  const [article, setArticle] = useState('');
  const [comment, setComment] = useState('');
  const [targetCashbox, setTargetCashbox] = useState('');

  const cashboxes = getCashboxes();

  const openModal = (type: ModalType, cashboxId: string) => {
    setModal(type);
    setModalCashbox(cashboxId);
    setAmount('');
    setArticle('');
    setComment('');
    setTargetCashbox('');
  };

  const handleSubmit = () => {
    const a = parseFloat(amount);
    if (isNaN(a) || a <= 0) { toast.error('Укажите корректную сумму'); return; }

    if (modal === 'withdraw') {
      const cb = cashboxes.find(c => c.id === modalCashbox);
      if (cb && a > cb.cash_amount) { toast.error('Недостаточно средств'); return; }
      addCashOperation(modalCashbox, 'expense', a, article || 'Выдача', comment, currentUser.full_name);
      toast.success(`Выдача ${a.toFixed(2)} ₽`);
    } else if (modal === 'deposit') {
      addCashOperation(modalCashbox, 'income', a, article || 'Внесение', comment, currentUser.full_name);
      toast.success(`Внесение ${a.toFixed(2)} ₽`);
    } else if (modal === 'transfer') {
      if (!targetCashbox || targetCashbox === modalCashbox) { toast.error('Выберите другую кассу'); return; }
      const cb = cashboxes.find(c => c.id === modalCashbox);
      if (cb && a > cb.cash_amount) { toast.error('Недостаточно средств'); return; }
      addCashOperation(modalCashbox, 'transfer', a, 'Перевод между кассами', comment, currentUser.full_name, targetCashbox);
      toast.success(`Перевод ${a.toFixed(2)} ₽`);
    }
    setModal(null);
    forceUpdate();
  };

  return (
    <div>
      <h1 className="page-header mb-4">Кассы</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {cashboxes.map(cb => (
          <div key={cb.id} className="card-widget">
            <div className="flex items-center justify-between mb-3">
              <span className="font-semibold text-sm">{cb.name}</span>
              <Home size={16} className="text-muted-foreground" />
            </div>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Денег наличными в кассе :</span>
                <span className="font-mono">{cb.cash_amount.toLocaleString('ru-RU', { minimumFractionDigits: 2 })} руб</span>
              </div>
              {cb.account_amount > 0 && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Денег на счете :</span>
                  <span className="font-mono">{cb.account_amount.toLocaleString('ru-RU', { minimumFractionDigits: 2 })} руб</span>
                </div>
              )}
              {cb.cash_amount !== cb.total && (
                <div className="flex justify-between border-t pt-1">
                  <span className="text-muted-foreground">Всего денег :</span>
                  <span className="font-mono font-medium">{cb.total.toLocaleString('ru-RU', { minimumFractionDigits: 2 })} руб</span>
                </div>
              )}
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={() => openModal('withdraw', cb.id)} className="flex items-center gap-1 bg-primary text-primary-foreground px-3 py-1.5 rounded text-xs font-medium hover:opacity-90"><ArrowUp size={12} /> Выдача</button>
              <button onClick={() => openModal('deposit', cb.id)} className="flex items-center gap-1 bg-destructive text-destructive-foreground px-3 py-1.5 rounded text-xs font-medium hover:opacity-90"><ArrowDown size={12} /> Внесение</button>
              <button onClick={() => openModal('transfer', cb.id)} className="flex items-center gap-1 bg-primary text-primary-foreground px-3 py-1.5 rounded text-xs font-medium hover:opacity-90"><ArrowLeftRight size={12} /> Перевод</button>
            </div>
          </div>
        ))}
      </div>

      <div className="mb-4">
        <h2 className="text-lg font-semibold">ККМ (онлайн-кассы)</h2>
        <div className="flex items-center gap-3 text-sm text-primary mt-1">
          <span className="hover:underline cursor-pointer">Лицензии</span>
          <span className="hover:underline cursor-pointer">Как настроить?</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockKkmDevices.map(kkm => (
          <div key={kkm.id} className="card-widget">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-sm">{kkm.name}</span>
              <Home size={16} className="text-muted-foreground" />
            </div>
            <div className="text-sm">
              <div><span className="font-medium">Номер ККТ</span> — <span className="font-mono text-xs">{kkm.kkt_number}</span></div>
              <div className="text-destructive text-xs mt-1">{kkm.integration_status}</div>
              <span className="text-primary text-xs hover:underline cursor-pointer">Как исправить?</span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for operations */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-foreground/20" onClick={() => setModal(null)} />
          <div className="relative bg-card rounded-lg shadow-2xl w-[420px] p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-sm">
                {modal === 'deposit' ? 'Внесение в кассу' : modal === 'withdraw' ? 'Выдача из кассы' : 'Перевод между кассами'}
              </h3>
              <button onClick={() => setModal(null)}><X size={16} /></button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-muted-foreground">Касса</label>
                <div className="text-sm font-medium">{cashboxes.find(c => c.id === modalCashbox)?.name}</div>
              </div>
              <div>
                <label className="text-xs text-muted-foreground">Сумма *</label>
                <input type="number" value={amount} onChange={e => setAmount(e.target.value)} className="w-full border rounded px-2 py-1.5 text-sm bg-background" placeholder="0.00" />
              </div>
              {modal === 'transfer' && (
                <div>
                  <label className="text-xs text-muted-foreground">Касса получатель *</label>
                  <select value={targetCashbox} onChange={e => setTargetCashbox(e.target.value)} className="w-full border rounded px-2 py-1.5 text-sm bg-background">
                    <option value="">Выберите кассу</option>
                    {cashboxes.filter(c => c.id !== modalCashbox).map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
              )}
              {modal !== 'transfer' && (
                <div>
                  <label className="text-xs text-muted-foreground">Статья</label>
                  <select value={article} onChange={e => setArticle(e.target.value)} className="w-full border rounded px-2 py-1.5 text-sm bg-background">
                    <option value="">—</option>
                    {mockTransactionArticles.filter(a => modal === 'deposit' ? a.type === 'income' : a.type === 'expense').map(a => <option key={a.id} value={a.name}>{a.name}</option>)}
                  </select>
                </div>
              )}
              <div>
                <label className="text-xs text-muted-foreground">Комментарий</label>
                <textarea value={comment} onChange={e => setComment(e.target.value)} className="w-full border rounded px-2 py-1.5 text-sm bg-background" rows={2} />
              </div>
              <div className="flex justify-end gap-2">
                <button onClick={() => setModal(null)} className="border px-4 py-1.5 rounded text-sm hover:bg-muted">Отмена</button>
                <button onClick={handleSubmit} className="btn-create">Провести</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
