import React, { useState } from 'react';
import { ROLE_LABELS, ROLE_PERMISSIONS, type AppRole } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { Plus, X } from 'lucide-react';

const ALL_ROLES = Object.keys(ROLE_LABELS) as AppRole[];

interface PermissionGroup {
  title: string;
  items: { key: string; label: string }[];
}

const permissionGroups: PermissionGroup[] = [
  {
    title: 'Общие',
    items: [
      { key: 'can_manage_settings', label: 'Доступ к настройкам' },
      { key: 'can_manage_users', label: 'Доступ к подписке' },
      { key: 'can_view_reports', label: 'Может экспортировать данные' },
      { key: 'can_manage_finance', label: 'Может делать возвраты' },
      { key: 'can_manage_salary', label: 'Может задавать зарплату в справочниках' },
      { key: 'can_view_all_locations', label: 'Может видеть контрагентов поставщиков' },
      { key: 'can_edit_orders', label: 'Может редактировать текст уведомления' },
    ],
  },
  {
    title: 'Главная',
    items: [
      { key: 'can_view_all_locations', label: 'Доступ ко всем пользователям' },
      { key: 'can_view_finance', label: 'Доступ к разделу финансы' },
      { key: 'can_view_reports', label: 'Может просматривать статистику по заказам за период' },
    ],
  },
  {
    title: 'Заказы',
    items: [
      { key: 'can_create_orders', label: 'Может принимать заказы' },
      { key: 'can_edit_orders', label: 'Может редактировать заказы' },
      { key: 'can_delete_orders', label: 'Может удалять заказы' },
      { key: 'can_change_status', label: 'Может менять статус заказа' },
    ],
  },
];

interface Props {
  onBack: () => void;
  tabs: { key: string; label: string }[];
  activeTab: string;
  onTabChange: (tab: any) => void;
}

export default function SettingsRoles({ onBack, tabs, activeTab, onTabChange }: Props) {
  const { currentUser } = useAuth();
  const [selectedRole, setSelectedRole] = useState<AppRole | null>(null);

  const currentUserRole = currentUser.roles[0];

  return (
    <div>
      {/* Tabs */}
      <div className="flex items-center gap-4 mb-4 border-b">
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => onTabChange(t.key)}
            className={`pb-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === t.key ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex">
        {/* Roles list */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            <button className="flex items-center gap-1.5 bg-primary text-primary-foreground px-3 py-1.5 rounded text-sm font-medium hover:bg-primary/90">
              <Plus size={14} /> Создать
            </button>
            <span className="text-xs text-muted-foreground">Подробнее в <span className="text-primary cursor-pointer">базе знаний</span></span>
          </div>

          <div className="mb-2 text-sm font-semibold">Роли</div>
          <div className="space-y-0.5">
            {ALL_ROLES.map(role => (
              <div
                key={role}
                onClick={() => setSelectedRole(role === selectedRole ? null : role)}
                className={`px-3 py-2 text-sm cursor-pointer rounded transition-colors ${
                  selectedRole === role ? 'bg-muted font-medium' : 'hover:bg-muted/50'
                }`}
              >
                {ROLE_LABELS[role]}
                {role === currentUserRole && <span className="text-muted-foreground text-xs ml-1">(ваша роль)</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Right drawer - role permissions */}
        {selectedRole && (
          <div className="w-[360px] min-w-[360px] border-l bg-card overflow-y-auto p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-base">{ROLE_LABELS[selectedRole]}</h3>
              <button onClick={() => setSelectedRole(null)}><X size={16} className="text-muted-foreground" /></button>
            </div>

            <div>
              <label className="text-xs text-muted-foreground">Название</label>
              <input className="w-full border rounded px-3 py-2 text-sm bg-background mt-1" defaultValue={ROLE_LABELS[selectedRole]} />
            </div>

            <div>
              <label className="text-xs text-muted-foreground">Начальная страница</label>
              <select className="w-full border rounded px-3 py-2 text-sm bg-background mt-1">
                <option>Заказы</option>
                <option>Главная</option>
                <option>Продажи</option>
                <option>Задачи</option>
              </select>
            </div>

            <button className="text-xs text-primary">Развернуть всё</button>

            {permissionGroups.map(group => (
              <details key={group.title} open className="border-t pt-2">
                <summary className="text-sm font-medium cursor-pointer">{group.title}</summary>
                <div className="mt-2 space-y-1.5">
                  {group.items.map(item => {
                    const perms = ROLE_PERMISSIONS[selectedRole];
                    const checked = (perms as any)[item.key] === true;
                    return (
                      <label key={item.key} className="flex items-center gap-2 py-0.5 text-sm cursor-pointer">
                        <input type="checkbox" defaultChecked={checked} className="rounded border-muted-foreground" />
                        {item.label}
                      </label>
                    );
                  })}
                </div>
              </details>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
