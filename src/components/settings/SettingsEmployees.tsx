import React, { useState } from 'react';
import { mockUsers } from '@/data/mock-data';
import { useAuth } from '@/contexts/AuthContext';
import { ROLE_LABELS, type AppRole } from '@/types';
import { Plus, X } from 'lucide-react';
import SettingsRoles from './SettingsRoles';

type EmployeeTab = 'employees' | 'roles' | 'salary' | 'account_owner';

interface NewEmployee {
  full_name: string;
  email: string;
  phone: string;
  password: string;
  role: AppRole;
}

export default function SettingsEmployees() {
  const { currentUser } = useAuth();
  const [tab, setTab] = useState<EmployeeTab>('employees');
  const [employees, setEmployees] = useState(mockUsers);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState<NewEmployee>({
    full_name: '', email: '', phone: '', password: '', role: 'engineer',
  });

  const tabs: { key: EmployeeTab; label: string }[] = [
    { key: 'employees', label: 'Сотрудники' },
    { key: 'roles', label: 'Роли' },
    { key: 'salary', label: 'Зарплата' },
    { key: 'account_owner', label: 'Владелец аккаунта' },
  ];

  // Group employees by role
  const grouped = new Map<string, typeof employees>();
  for (const emp of employees) {
    const roleLabel = emp.roles.map(r => ROLE_LABELS[r]).join(', ');
    if (!grouped.has(roleLabel)) grouped.set(roleLabel, []);
    grouped.get(roleLabel)!.push(emp);
  }

  const handleCreate = () => {
    if (!form.full_name.trim() || !form.email.trim()) return;
    const newEmp = {
      id: `u-${Date.now()}`,
      organization_id: 'org-1',
      full_name: form.full_name,
      email: form.email,
      phone: form.phone,
      roles: [form.role] as AppRole[],
      location_ids: ['loc-1'],
      is_active: true,
    };
    setEmployees(prev => [...prev, newEmp]);
    setForm({ full_name: '', email: '', phone: '', password: '', role: 'engineer' });
    setShowCreate(false);
  };

  if (tab === 'roles') return <SettingsRoles onBack={() => setTab('employees')} tabs={tabs} activeTab={tab} onTabChange={setTab} />;

  return (
    <div>
      {/* Tabs */}
      <div className="flex items-center gap-4 mb-4 border-b">
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`pb-2 text-sm font-medium border-b-2 transition-colors ${
              tab === t.key ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'employees' && (
        <>
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => setShowCreate(true)}
              className="flex items-center gap-1.5 bg-primary text-primary-foreground px-3 py-1.5 rounded text-sm font-medium hover:bg-primary/90"
            >
              <Plus size={14} /> Создать
            </button>
            <span className="text-xs text-muted-foreground">Подробнее в <span className="text-primary cursor-pointer">базе знаний</span></span>
          </div>

          {/* Create form */}
          {showCreate && (
            <div className="border rounded-lg p-4 mb-4 bg-card max-w-lg space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold">Новый сотрудник</h3>
                <button onClick={() => setShowCreate(false)}><X size={16} className="text-muted-foreground" /></button>
              </div>
              <div>
                <label className="text-xs text-muted-foreground">ФИО</label>
                <input
                  className="w-full border rounded px-3 py-1.5 text-sm bg-background mt-1"
                  placeholder="Фамилия Имя Отчество"
                  value={form.full_name}
                  onChange={e => setForm(p => ({ ...p, full_name: e.target.value }))}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-muted-foreground">Email</label>
                  <input
                    className="w-full border rounded px-3 py-1.5 text-sm bg-background mt-1"
                    type="email"
                    placeholder="email@example.com"
                    value={form.email}
                    onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Телефон</label>
                  <input
                    className="w-full border rounded px-3 py-1.5 text-sm bg-background mt-1"
                    placeholder="+7 (xxx) xxx-xx-xx"
                    value={form.phone}
                    onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-muted-foreground">Пароль</label>
                  <input
                    className="w-full border rounded px-3 py-1.5 text-sm bg-background mt-1"
                    type="password"
                    placeholder="Пароль для входа"
                    value={form.password}
                    onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Роль</label>
                  <select
                    className="w-full border rounded px-3 py-1.5 text-sm bg-background mt-1"
                    value={form.role}
                    onChange={e => setForm(p => ({ ...p, role: e.target.value as AppRole }))}
                  >
                    {Object.entries(ROLE_LABELS).map(([key, label]) => (
                      <option key={key} value={key}>{label}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex gap-2 pt-1">
                <button onClick={handleCreate} className="bg-primary text-primary-foreground px-4 py-1.5 rounded text-sm font-medium">Создать</button>
                <button onClick={() => setShowCreate(false)} className="border px-4 py-1.5 rounded text-sm">Отмена</button>
              </div>
            </div>
          )}

          {/* Employees table grouped by role */}
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-xs text-muted-foreground">
                <th className="py-2 px-2">Сотрудники</th>
                <th className="py-2 px-2">Роль</th>
                <th className="py-2 px-2">Email</th>
                <th className="py-2 px-2">Телефон</th>
                <th className="py-2 px-2">Telegram</th>
                <th className="py-2 px-2">Max</th>
              </tr>
            </thead>
            <tbody>
              {Array.from(grouped.entries()).map(([roleLabel, emps]) => (
                <React.Fragment key={roleLabel}>
                  <tr>
                    <td colSpan={6} className="py-2 px-2 font-semibold text-foreground bg-muted/30 text-sm">{roleLabel}</td>
                  </tr>
                  {emps.map(emp => (
                    <tr key={emp.id} className="border-b hover:bg-muted/50">
                      <td className="py-2 px-2">
                        {emp.full_name}
                        {emp.id === currentUser.id && <span className="text-muted-foreground text-xs ml-1">(это вы)</span>}
                      </td>
                      <td className="py-2 px-2 text-muted-foreground">{emp.roles.map(r => ROLE_LABELS[r]).join(', ')}</td>
                      <td className="py-2 px-2 text-muted-foreground">{emp.email}</td>
                      <td className="py-2 px-2 text-muted-foreground">{emp.phone || '—'}</td>
                      <td className="py-2 px-2">
                        <span className={emp.phone ? 'text-green-600 text-xs' : 'text-muted-foreground text-xs'}>
                          {emp.phone ? 'Подтвержден' : 'Нет'}
                        </span>
                      </td>
                      <td className="py-2 px-2 text-muted-foreground text-xs">Нет</td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </>
      )}

      {tab === 'salary' && (
        <div className="text-sm text-muted-foreground p-8 text-center">Настройки зарплат сотрудников</div>
      )}

      {tab === 'account_owner' && (
        <div className="max-w-md space-y-3">
          <h3 className="text-sm font-semibold">Владелец аккаунта</h3>
          <p className="text-sm">{currentUser.full_name}</p>
          <p className="text-xs text-muted-foreground">{currentUser.email}</p>
        </div>
      )}
    </div>
  );
}
