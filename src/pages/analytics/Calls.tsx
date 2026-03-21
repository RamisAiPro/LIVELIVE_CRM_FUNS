import React, { useState, useMemo } from 'react';
import { mockCallLogs, mockCounterparties, mockUsers } from '@/data/mock-data';
import { PhoneIncoming, PhoneOutgoing, PhoneMissed, Plus, Play, Download, X } from 'lucide-react';
import { toast } from 'sonner';
import type { CallLog } from '@/types';

export default function Calls() {
  const [dateFrom, setDateFrom] = useState('2026-03-16');
  const [dateTo, setDateTo] = useState('2026-03-21');
  const [dirFilter, setDirFilter] = useState('');
  const [resultFilter, setResultFilter] = useState('');
  const [calls, setCalls] = useState<CallLog[]>(mockCallLogs);
  const [selectedCall, setSelectedCall] = useState<CallLog | null>(null);
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

  const filtered = useMemo(() => {
    let list = calls;
    if (dateFrom) list = list.filter(c => c.created_at >= dateFrom);
    if (dateTo) list = list.filter(c => c.created_at <= dateTo + 'T23:59:59Z');
    if (dirFilter) list = list.filter(c => c.direction === dirFilter);
    if (resultFilter) list = list.filter(c => c.result === resultFilter);
    return list;
  }, [calls, dateFrom, dateTo, dirFilter, resultFilter]);

  const results = [...new Set(calls.map(c => c.result).filter(Boolean))];

  const addComment = (callId: string) => {
    const text = commentInputs[callId];
    if (!text?.trim()) return;
    setCalls(prev => prev.map(c => c.id === callId ? { ...c, result: (c.result || '') + '; ' + text.trim() } : c));
    setCommentInputs(p => ({ ...p, [callId]: '' }));
    toast.success('Комментарий добавлен');
  };

  const fmtDuration = (sec: number) => {
    if (sec <= 0) return '—';
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}.${String(s).padStart(2, '0')}`;
  };

  return (
    <div>
      <h1 className="page-header mb-4">Звонки</h1>

      <div className="filter-bar mb-4">
        <div className="flex items-center gap-2">
          <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} className="border rounded px-2 py-1 text-sm bg-background" />
          <span className="text-xs">-</span>
          <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} className="border rounded px-2 py-1 text-sm bg-background" />
        </div>
        <select value={dirFilter} onChange={e => setDirFilter(e.target.value)} className="border rounded px-2 py-1.5 text-sm bg-background">
          <option value="">Все направления</option>
          <option value="incoming">Входящие</option>
          <option value="outgoing">Исходящие</option>
        </select>
        <select value={resultFilter} onChange={e => setResultFilter(e.target.value)} className="border rounded px-2 py-1.5 text-sm bg-background">
          <option value="">Все результаты</option>
          {results.map(r => <option key={r} value={r!}>{r}</option>)}
        </select>
      </div>

      <div className="border rounded-lg overflow-hidden bg-card">
        <table className="enterprise-table">
          <thead>
            <tr>
              <th>ДАТА</th>
              <th></th>
              <th>СОБЫТИЕ</th>
              <th>ВНУТРЕННИЙ НОМЕР</th>
              <th>НАШ НОМЕР</th>
              <th>СОТРУДНИК</th>
              <th>КОНТРАГЕНТ</th>
              <th>ЗАКАЗ</th>
              <th>РЕЗУЛЬТАТ</th>
              <th></th>
              <th></th>
              <th>КОММЕНТАРИЙ</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id}>
                <td className="text-xs text-muted-foreground whitespace-nowrap">
                  {new Date(c.created_at).toLocaleDateString('ru-RU')} - {new Date(c.created_at).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
                </td>
                <td>
                  {c.direction === 'incoming' ? <PhoneIncoming size={14} className="text-success" /> : <PhoneOutgoing size={14} className="text-primary" />}
                </td>
                <td className="text-xs">
                  {c.direction === 'incoming' ? 'Входящий с номера' : 'Исходящий на номер'} {c.phone_number}
                </td>
                <td className="text-xs font-mono"></td>
                <td className="text-xs font-mono">{c.phone_number.replace(/\D/g, '')}</td>
                <td className="text-xs">{c.user_name || '—'}</td>
                <td className="text-xs">
                  {c.counterparty_name ? (
                    <span className="text-primary">{c.counterparty_name}</span>
                  ) : (
                    <span className="text-primary cursor-pointer hover:underline">Создать</span>
                  )}
                </td>
                <td className="text-xs">
                  {c.order_id ? (
                    <span className="text-primary">{c.order_id}</span>
                  ) : (
                    <span className="text-primary cursor-pointer hover:underline">Создать</span>
                  )}
                </td>
                <td className="text-xs">{c.result || 'Не ответили'}</td>
                <td className="text-xs flex items-center gap-1">
                  <button className="p-0.5 hover:bg-muted rounded" title="Воспроизвести"><Play size={12} /></button>
                  <button className="p-0.5 hover:bg-muted rounded" title="Скачать"><Download size={12} /></button>
                  <span className="font-mono text-muted-foreground">{fmtDuration(c.duration_seconds)}</span>
                </td>
                <td></td>
                <td>
                  <div className="flex items-center gap-1">
                    <input
                      className="border rounded px-1.5 py-0.5 text-xs bg-background w-20"
                      placeholder="Добавить"
                      value={commentInputs[c.id] || ''}
                      onChange={e => setCommentInputs(p => ({ ...p, [c.id]: e.target.value }))}
                      onKeyDown={e => e.key === 'Enter' && addComment(c.id)}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="text-xs text-muted-foreground mt-2">Всего звонков: {filtered.length}</div>
    </div>
  );
}
