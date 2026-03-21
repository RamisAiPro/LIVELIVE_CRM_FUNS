import React from 'react';
import type { ServiceOrder, OrderLineItem } from '@/types';
import { mockUsers } from '@/data/mock-data';
import { Plus } from 'lucide-react';

interface Props {
  order: ServiceOrder;
  lineItems: OrderLineItem[];
}

export default function OrderWorksTab({ order, lineItems }: Props) {
  const total = lineItems.reduce((s, li) => s + li.price * li.quantity - li.discount, 0);
  const totalDiscount = lineItems.reduce((s, li) => s + li.discount, 0);
  const totalAfterDiscount = total;
  
  return (
    <div className="space-y-4">
      {/* Manager selector */}
      <div>
        <select className="w-full border rounded px-3 py-2 text-sm bg-background" defaultValue={order.manager_name}>
          {mockUsers.map(u => <option key={u.id} value={u.full_name}>{u.full_name}</option>)}
        </select>
      </div>

      {/* Add work/part controls */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-muted-foreground">Добавить</span>
        <select className="border rounded px-2 py-1.5 text-sm bg-background flex-1 max-w-[200px]">
          <option>Выполненную работу</option>
          <option>Запчасть</option>
        </select>
        <span className="text-muted-foreground">или</span>
        <div className="flex border rounded overflow-hidden">
          <button className="px-3 py-1.5 text-sm bg-primary text-primary-foreground">Запчасти / Работы</button>
        </div>
      </div>

      {/* Line items table */}
      <table className="enterprise-table">
        <thead>
          <tr>
            <th>Наименование</th>
            <th>Кол-во</th>
            <th>Гарантия</th>
            <th>Цена, руб</th>
            <th>Сумма, руб</th>
          </tr>
        </thead>
        <tbody>
          {lineItems.map(li => (
            <tr key={li.id}>
              <td>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-muted-foreground">●</span>
                  <div>
                    <div>{li.name}</div>
                    <div className="text-muted-foreground">{li.engineer_name}</div>
                  </div>
                </div>
              </td>
              <td className="text-xs font-mono">{li.quantity}</td>
              <td className="text-xs">{li.warranty_days > 0 ? 'да' : 'нет'}</td>
              <td className="text-xs font-mono">{li.price.toFixed(2)}</td>
              <td className="text-xs font-mono font-medium">
                {li.discount > 0 && <div className="text-muted-foreground line-through">-{li.discount.toFixed(2)}</div>}
                {(li.price * li.quantity - li.discount).toFixed(2)}
              </td>
            </tr>
          ))}
          {lineItems.length === 0 && (
            <tr><td colSpan={5} className="text-center text-xs text-muted-foreground py-4">Нет записей</td></tr>
          )}
        </tbody>
      </table>

      {/* Totals */}
      <div className="text-right space-y-1 text-sm">
        <div className="flex justify-end gap-4">
          <span className="text-muted-foreground">Всего:</span>
          <span className="font-mono font-medium w-24 text-right">{(total + totalDiscount).toFixed(2)} руб</span>
        </div>
        {totalDiscount > 0 && (
          <div className="flex justify-end gap-4">
            <span className="text-muted-foreground">Скидка:</span>
            <span className="font-mono w-24 text-right">{totalDiscount.toFixed(2)} руб</span>
          </div>
        )}
        <div className="flex justify-end gap-4">
          <span className="text-muted-foreground">Всего со скидкой:</span>
          <span className="font-mono font-medium w-24 text-right">{totalAfterDiscount.toFixed(2)} руб</span>
        </div>
        <div className="flex justify-end gap-4">
          <span className="text-muted-foreground">Внесено:</span>
          <span className="font-mono font-medium text-success w-24 text-right">{order.paid_amount.toFixed(2)} руб</span>
        </div>
      </div>

      {/* Discount toggle */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Скидка</span>
        <div className="flex border rounded overflow-hidden text-xs">
          <button className="px-2 py-1 bg-primary text-primary-foreground">нет</button>
          <button className="px-2 py-1 hover:bg-muted">%</button>
        </div>
      </div>

      {/* Verdict */}
      <div>
        <label className="text-xs text-muted-foreground">Вердикт / рекомендации контрагенту</label>
        <textarea className="w-full border rounded px-3 py-2 text-sm mt-1 bg-background" rows={3} defaultValue={order.verdict || ''} placeholder="Введите вердикт..." />
      </div>
    </div>
  );
}
