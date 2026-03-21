import React, { useState } from 'react';
import { mockPayrollEntries, mockUsers, mockLocations } from '@/data/mock-data';

export default function Salary() {
  const [selectedUser, setSelectedUser] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('2026-03');

  const filtered = mockPayrollEntries.filter(e => {
    if (selectedUser && e.user_id !== selectedUser) return false;
    if (selectedLocation && e.location_id !== selectedLocation) return false;
    if (e.period !== selectedPeriod) return false;
    return true;
  });

  const totalAccrued = filtered.reduce((s, e) => s + (e.type !== 'penalty' ? e.amount : 0), 0);
  const totalPenalties = filtered.reduce((s, e) => s + (e.type === 'penalty' ? e.amount : 0), 0);
  const totalToPay = totalAccrued - totalPenalties;

  // Group by user
  const userGroups = filtered.reduce<Record<string, typeof filtered>>((acc, e) => {
    if (!acc[e.user_name]) acc[e.user_name] = [];
    acc[e.user_name].push(e);
    return acc;
  }, {});

  return (
    <div>
      <h1 className="page-header mb-4">Зарплата</h1>

      <div className="filter-bar mb-4">
        <select value={selectedUser} onChange={e => setSelectedUser(e.target.value)} className="border rounded px-2 py-1.5 text-sm bg-card">
          <option value="">Все сотрудники</option>
          {mockUsers.map(u => <option key={u.id} value={u.id}>{u.full_name}</option>)}
        </select>
        <select value={selectedLocation} onChange={e => setSelectedLocation(e.target.value)} className="border rounded px-2 py-1.5 text-sm bg-card">
          <option value="">Все локации</option>
          {mockLocations.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
        </select>
        <input type="month" value={selectedPeriod} onChange={e => setSelectedPeriod(e.target.value)} className="border rounded px-2 py-1.5 text-sm bg-card" />
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="card-widget">
          <div className="text-xs text-muted-foreground">Начислено</div>
          <div className="text-xl font-bold font-mono text-success">{totalAccrued.toLocaleString('ru-RU')} ₽</div>
        </div>
        <div className="card-widget">
          <div className="text-xs text-muted-foreground">Штрафы</div>
          <div className="text-xl font-bold font-mono text-destructive">{totalPenalties.toLocaleString('ru-RU')} ₽</div>
        </div>
        <div className="card-widget">
          <div className="text-xs text-muted-foreground">К выплате</div>
          <div className="text-xl font-bold font-mono">{totalToPay.toLocaleString('ru-RU')} ₽</div>
        </div>
      </div>

      <div className="border rounded-lg overflow-hidden bg-card">
        <table className="enterprise-table">
          <thead>
            <tr><th>Сотрудник</th><th>Тип</th><th>Описание</th><th>Сумма</th><th>Дата</th></tr>
          </thead>
          <tbody>
            {Object.entries(userGroups).map(([userName, entries]) => (
              <React.Fragment key={userName}>
                <tr className="bg-muted/30">
                  <td colSpan={3} className="text-xs font-semibold">{userName}</td>
                  <td className="text-xs font-mono font-semibold text-right">
                    {entries.reduce((s, e) => s + (e.type === 'penalty' ? -e.amount : e.amount), 0).toLocaleString('ru-RU')} ₽
                  </td>
                  <td></td>
                </tr>
                {entries.map(e => (
                  <tr key={e.id}>
                    <td className="text-xs pl-6">{e.user_name}</td>
                    <td className="text-xs">
                      {e.type === 'salary' && '💰 Оклад'}
                      {e.type === 'bonus' && '⭐ Премия'}
                      {e.type === 'penalty' && '⚠️ Штраф'}
                      {e.type === 'auto_accrual' && '🔧 Начисление'}
                    </td>
                    <td className="text-xs">{e.description}</td>
                    <td className={`text-xs font-mono ${e.type === 'penalty' ? 'text-destructive' : 'text-success'}`}>
                      {e.type === 'penalty' ? '-' : '+'}{e.amount.toLocaleString('ru-RU')} ₽
                    </td>
                    <td className="text-xs text-muted-foreground">{new Date(e.created_at).toLocaleDateString('ru-RU')}</td>
                  </tr>
                ))}
              </React.Fragment>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={5} className="text-center text-xs text-muted-foreground py-4">Нет записей за выбранный период</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
