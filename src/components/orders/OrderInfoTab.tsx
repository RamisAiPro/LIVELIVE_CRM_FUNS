import React from 'react';
import type { ServiceOrder, OrderStatus } from '@/types';
import { ORDER_STATUS_LABELS } from '@/types';
import { mockUsers, mockAdSources, mockDeviceTypes } from '@/data/mock-data';
import { Phone, MessageCircle } from 'lucide-react';

interface Props {
  order: ServiceOrder;
}

export default function OrderInfoTab({ order }: Props) {
  const statusOptions: OrderStatus[] = ['new', 'in_progress', 'pending', 'ready', 'issued', 'closed', 'refused', 'cancelled'];

  return (
    <div className="space-y-5">
      {/* Тип заказа */}
      <section>
        <h3 className="text-sm font-semibold text-primary mb-2">ТИП ЗАКАЗА</h3>
        <select className="w-full max-w-xs border rounded px-3 py-2 text-sm bg-background" defaultValue={order.order_type}>
          <option>Впервые</option>
          <option>Повторный</option>
          <option>Гарантийный</option>
          <option>Сервисный Центр</option>
        </select>
      </section>

      {/* Клиент */}
      <section>
        <h3 className="text-sm font-semibold text-primary mb-3">КЛИЕНТ</h3>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-muted-foreground">Город *</label>
            <input className="w-full border rounded px-3 py-2 text-sm mt-1 bg-background" defaultValue={order.city || 'Ставрополь'} />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Улица *</label>
            <input className="w-full border rounded px-3 py-2 text-sm mt-1 bg-background" defaultValue={order.street || ''} />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Номер дома *</label>
            <input className="w-full border rounded px-3 py-2 text-sm mt-1 bg-background" defaultValue={order.house || ''} />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Квартира *</label>
            <input className="w-full border rounded px-3 py-2 text-sm mt-1 bg-background" defaultValue={order.apartment || ''} />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Подъезд *</label>
            <input className="w-full border rounded px-3 py-2 text-sm mt-1 bg-background" defaultValue={order.entrance || ''} />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Этаж *</label>
            <input className="w-full border rounded px-3 py-2 text-sm mt-1 bg-background" defaultValue={order.floor || ''} />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Имя *</label>
            <div className="flex items-center gap-1 mt-1">
              <input className="flex-1 border rounded px-3 py-2 text-sm bg-background" defaultValue={order.counterparty_name} />
              <button className="p-1.5 hover:bg-muted rounded"><span className="text-xs">✏️</span></button>
            </div>
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Телефон *</label>
            <div className="flex items-center gap-1 mt-1">
              <input className="flex-1 border rounded px-3 py-2 text-sm bg-background font-mono" defaultValue={order.counterparty_phone} />
              <button className="p-1 hover:bg-muted rounded text-primary"><Phone size={16} /></button>
              <button className="p-1 hover:bg-muted rounded text-success"><MessageCircle size={16} /></button>
              <button className="p-1 hover:bg-muted rounded text-success"><MessageCircle size={16} /></button>
            </div>
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Возраст *</label>
            <input className="w-full border rounded px-3 py-2 text-sm mt-1 bg-background" defaultValue="45+" />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Рекламный источник *</label>
            <select className="w-full border rounded px-3 py-2 text-sm mt-1 bg-background" defaultValue={order.ad_source || ''}>
              <option value="">—</option>
              {mockAdSources.map(a => <option key={a.id} value={a.name}>{a.name}</option>)}
            </select>
          </div>
        </div>
      </section>

      {/* Устройство и неисправности */}
      <section>
        <h3 className="text-sm font-semibold text-primary mb-3">УСТРОЙСТВО И НЕИСПРАВНОСТИ</h3>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-muted-foreground">Город *</label>
            <select className="w-full border rounded px-3 py-2 text-sm mt-1 bg-background" defaultValue={order.city || 'Ставрополь'}>
              <option>Ставрополь</option>
              <option>Краснодар</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Улица, номер дома-квартира *</label>
            <input className="w-full border rounded px-3 py-2 text-sm mt-1 bg-background" defaultValue={`${order.street || ''} ${order.house || ''}`} />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Тип устройства *</label>
            <select className="w-full border rounded px-3 py-2 text-sm mt-1 bg-background" defaultValue={order.device_type}>
              {mockDeviceTypes.map(dt => <option key={dt.id} value={dt.name}>{dt.name}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Тип устройства 2</label>
            <input className="w-full border rounded px-3 py-2 text-sm mt-1 bg-background" />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Фирма *</label>
            <input className="w-full border rounded px-3 py-2 text-sm mt-1 bg-background" defaultValue={order.device_brand || ''} />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Фирма 2</label>
            <input className="w-full border rounded px-3 py-2 text-sm mt-1 bg-background" />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Неисправность *</label>
            <div className="mt-1 flex items-center gap-1">
              <div className="flex-1 border rounded px-3 py-2 text-sm bg-background flex items-center gap-1 flex-wrap">
                <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-xs flex items-center gap-1">
                  {order.failure_description}
                  <button className="text-primary hover:text-destructive">×</button>
                </span>
              </div>
              <select className="border rounded px-2 py-2 text-sm bg-background">
                <option>▾</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Неисправность 2</label>
            <input className="w-full border rounded px-3 py-2 text-sm mt-1 bg-background" />
          </div>
        </div>
      </section>

      {/* Дополнительная информация */}
      <section>
        <h3 className="text-sm font-semibold text-primary mb-3">ДОПОЛНИТЕЛЬНАЯ ИНФОРМАЦИЯ</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <label className="text-xs text-muted-foreground">Мастер</label>
            <select className="w-full border rounded px-3 py-2 text-sm mt-1 bg-background" defaultValue={order.engineer_name || order.manager_name}>
              {mockUsers.map(u => <option key={u.id} value={u.full_name}>{u.full_name}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Время заявки *</label>
            <div className="flex items-center gap-1 mt-1">
              <input className="flex-1 border rounded px-3 py-2 text-sm bg-background" 
                defaultValue={new Date(order.created_at).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })} />
              <button className="p-1 hover:bg-muted rounded text-muted-foreground">×</button>
            </div>
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Крайний срок</label>
            <input type="datetime-local" className="w-full border rounded px-3 py-2 text-sm mt-1 bg-background" defaultValue={order.deadline || ''} />
          </div>
        </div>
      </section>

      {/* Save buttons */}
      <div className="flex gap-2 pt-2">
        <button className="bg-success text-success-foreground px-5 py-2 rounded text-sm font-medium hover:opacity-90">Сохранить</button>
        <button className="border px-4 py-2 rounded text-sm hover:bg-muted">Закрыть</button>
      </div>
    </div>
  );
}
