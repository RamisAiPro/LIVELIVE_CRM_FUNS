import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import {
  Building2, MapPin, Users, Shield, CreditCard,
  Tag, ListChecks, FileText, Printer,
  Phone, MessageSquare, Send, ShoppingBag, Link2, Globe, Webhook, Zap, Bell
} from 'lucide-react';
import SettingsGeneral from '@/components/settings/SettingsGeneral';
import SettingsLocations from '@/components/settings/SettingsLocations';
import SettingsEmployees from '@/components/settings/SettingsEmployees';
import SettingsRoles from '@/components/settings/SettingsRoles';

type SettingsSection = 'general' | 'locations' | 'employees' | 'security' | 'subscription'
  | 'prices' | 'statuses' | 'form-editor' | 'print-forms'
  | 'telephony' | 'messengers' | 'sms' | 'order-widget' | 'api' | 'webhook' | 'amocrm' | 'notifications';

interface NavGroup {
  title: string;
  items: { key: SettingsSection; label: string; icon: React.ReactNode }[];
}

const navGroups: NavGroup[] = [
  {
    title: 'КОМПАНИЯ',
    items: [
      { key: 'general', label: 'Общие', icon: <Building2 size={16} /> },
      { key: 'locations', label: 'Локации', icon: <MapPin size={16} /> },
      { key: 'employees', label: 'Сотрудники', icon: <Users size={16} /> },
      { key: 'security', label: 'Безопасность', icon: <Shield size={16} /> },
      { key: 'subscription', label: 'Подписка', icon: <CreditCard size={16} /> },
    ],
  },
  {
    title: 'СИСТЕМА',
    items: [
      { key: 'prices', label: 'Цены', icon: <Tag size={16} /> },
      { key: 'statuses', label: 'Статусы', icon: <ListChecks size={16} /> },
      { key: 'form-editor', label: 'Редактор форм', icon: <FileText size={16} /> },
      { key: 'print-forms', label: 'Печатные формы', icon: <Printer size={16} /> },
    ],
  },
  {
    title: 'ИНТЕГРАЦИИ',
    items: [
      { key: 'telephony', label: 'Телефония', icon: <Phone size={16} /> },
      { key: 'messengers', label: 'Мессенджеры', icon: <MessageSquare size={16} /> },
      { key: 'sms', label: 'SMS операторы', icon: <Send size={16} /> },
      { key: 'order-widget', label: 'Виджет заказов', icon: <ShoppingBag size={16} /> },
      { key: 'api', label: 'Доступ к API', icon: <Link2 size={16} /> },
      { key: 'webhook', label: 'Webhook', icon: <Webhook size={16} /> },
      { key: 'amocrm', label: 'AmoCRM', icon: <Zap size={16} /> },
      { key: 'notifications', label: 'Уведомления', icon: <Bell size={16} /> },
    ],
  },
];

export default function Settings() {
  const { permissions } = useAuth();
  const [activeSection, setActiveSection] = useState<SettingsSection>('employees');

  if (!permissions.can_manage_settings) {
    return <Navigate to="/" replace />;
  }

  const renderContent = () => {
    switch (activeSection) {
      case 'general': return <SettingsGeneral />;
      case 'locations': return <SettingsLocations />;
      case 'employees': return <SettingsEmployees />;
      default:
        return (
          <div className="flex items-center justify-center h-64 text-muted-foreground">
            <p className="text-sm">Раздел «{navGroups.flatMap(g => g.items).find(i => i.key === activeSection)?.label}» в разработке</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-full -m-2 md:-m-4">
      {/* Left sidebar */}
      <aside className="w-[180px] min-w-[180px] border-r bg-card overflow-y-auto py-3">
        {navGroups.map(group => (
          <div key={group.title} className="mb-3">
            <div className="px-4 py-1 text-[10px] font-semibold text-muted-foreground tracking-wider">{group.title}</div>
            {group.items.map(item => (
              <button
                key={item.key}
                onClick={() => setActiveSection(item.key)}
                className={`w-full text-left px-4 py-1.5 text-xs flex items-center gap-2 transition-colors ${
                  activeSection === item.key
                    ? 'bg-primary/10 text-primary font-medium border-l-2 border-primary'
                    : 'text-foreground hover:bg-muted'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        ))}
      </aside>

      {/* Main content */}
      <div className="flex-1 overflow-auto p-4">
        {renderContent()}
      </div>
    </div>
  );
}
