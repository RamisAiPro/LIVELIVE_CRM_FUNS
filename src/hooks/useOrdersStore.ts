import { useState, useCallback } from 'react';
import type { ServiceOrder, OrderLineItem, OrderEvent, CashTransaction, Cashbox } from '@/types';
import { ORDER_STATUS_LABELS } from '@/types';
import { mockOrders as initialOrders, mockOrderLineItems as initialLineItems, mockOrderEvents as initialEvents, mockCashTransactions as initialTransactions, mockCashboxes as initialCashboxes, mockCounterparties, mockUsers } from '@/data/mock-data';

let nextOrderNum = 5617;
let nextEvId = 10000;
let nextLiId = 10000;
let nextTxId = 100;

// Global mutable store (simple approach without external state management)
let _orders = [...initialOrders];
let _lineItems = [...initialLineItems];
let _events = [...initialEvents];
let _transactions = [...initialTransactions];
let _cashboxes = initialCashboxes.map(c => ({ ...c }));

export function getOrders() { return _orders; }
export function getLineItems() { return _lineItems; }
export function getEvents() { return _events; }
export function getTransactions() { return _transactions; }
export function getCashboxes() { return _cashboxes; }

export function addOrder(data: {
  counterparty_id: string; device_type: string; brand: string; model: string;
  failure: string; order_type: string; ad_source: string; engineer_id: string;
  notes: string; location_id: string; manager_id: string; manager_name: string;
}): ServiceOrder {
  const cp = mockCounterparties.find(c => c.id === data.counterparty_id);
  const eng = mockUsers.find(u => u.id === data.engineer_id);
  const num = nextOrderNum++;
  const now = new Date().toISOString();
  const order: ServiceOrder = {
    id: `ord-${num}`,
    order_number: `СТАБ${num}`,
    organization_id: 'org-1',
    location_id: data.location_id || 'loc-1',
    status: 'service_center_new',
    order_type: data.order_type || 'Впервые',
    counterparty_id: data.counterparty_id,
    counterparty_name: cp?.name || '',
    counterparty_phone: cp?.phone || '',
    counterparty_address: cp?.address,
    device_type: data.device_type,
    device_brand: data.brand,
    device_model: data.model,
    failure_description: data.failure,
    verdict: data.notes || undefined,
    manager_id: data.manager_id,
    manager_name: data.manager_name,
    engineer_id: data.engineer_id || undefined,
    engineer_name: eng?.full_name,
    ad_source: data.ad_source,
    total_amount: 0,
    discount: 0,
    paid_amount: 0,
    created_at: now,
    updated_at: now,
    photos: [],
    city: cp?.address?.split(',')[0],
  };
  _orders = [order, ..._orders];

  // Create initial events
  _events = [
    { id: `ev-${nextEvId++}`, order_id: order.id, event_type: 'status_change', description: 'Создан заказ', user_name: data.manager_name, created_at: now, color: 'info' },
    { id: `ev-${nextEvId++}`, order_id: order.id, event_type: 'status_change', description: 'Сервисный Центр', user_name: data.manager_name, created_at: now, color: 'warning' },
    ..._events,
  ];

  return order;
}

export function updateOrderStatus(orderId: string, newStatus: ServiceOrder['status'], userName: string) {
  const now = new Date().toISOString();
  _orders = _orders.map(o => o.id === orderId ? { ...o, status: newStatus, updated_at: now } : o);
  const colorMap: Record<string, string> = {
    service_center_new: 'warning', in_transit: 'info', in_progress: 'info',
    out_for_parts: 'info', in_progress_sd: 'info', service_center_work: 'info',
    waiting_parts: 'warning', callback: 'warning', debt: 'warning',
    closed: 'closed', refused: 'destructive', warehouse: 'success',
  };
  _events = [
    { id: `ev-${nextEvId++}`, order_id: orderId, event_type: 'status_change', description: ORDER_STATUS_LABELS[newStatus] || newStatus, user_name: userName, created_at: now, color: colorMap[newStatus] || 'info' },
    ..._events,
  ];
}

export function updateOrderField(orderId: string, field: string, value: any, userName: string) {
  const now = new Date().toISOString();
  _orders = _orders.map(o => o.id === orderId ? { ...o, [field]: value, updated_at: now } : o);
  _events = [
    { id: `ev-${nextEvId++}`, order_id: orderId, event_type: 'data_changed', description: `Изменены данные по заказу`, user_name: userName, created_at: now, details: `Поле: ${field}`, color: 'info' },
    ..._events,
  ];
}

export function deleteOrder(orderId: string) {
  _orders = _orders.filter(o => o.id !== orderId);
  _lineItems = _lineItems.filter(li => li.order_id !== orderId);
  _events = _events.filter(e => e.order_id !== orderId);
}

export function addLineItem(orderId: string, item: { name: string; type: 'work' | 'product' | 'service'; price: number; quantity: number; engineer_id?: string; engineer_name?: string }, userName: string): OrderLineItem {
  const now = new Date().toISOString();
  const li: OrderLineItem = {
    id: `li-${nextLiId++}`,
    order_id: orderId,
    type: item.type,
    name: item.name,
    quantity: item.quantity,
    price: item.price,
    cost_price: 0,
    discount: 0,
    warranty_days: 0,
    engineer_percent: 0,
    engineer_id: item.engineer_id,
    engineer_name: item.engineer_name,
  };
  _lineItems = [..._lineItems, li];

  // Recalculate order total
  const orderItems = _lineItems.filter(l => l.order_id === orderId);
  const total = orderItems.reduce((s, l) => s + l.price * l.quantity - l.discount, 0);
  _orders = _orders.map(o => o.id === orderId ? { ...o, total_amount: total, updated_at: now } : o);

  _events = [
    { id: `ev-${nextEvId++}`, order_id: orderId, event_type: 'work_added', description: `Добавлена ${item.type === 'work' ? 'работа' : 'позиция'}`, user_name: userName, created_at: now, details: `${item.name}\n${item.quantity} x ${item.price.toFixed(2)} руб`, color: 'success' },
    ..._events,
  ];

  return li;
}

export function removeLineItem(orderId: string, lineItemId: string, userName: string) {
  const li = _lineItems.find(l => l.id === lineItemId);
  _lineItems = _lineItems.filter(l => l.id !== lineItemId);
  const now = new Date().toISOString();

  const orderItems = _lineItems.filter(l => l.order_id === orderId);
  const total = orderItems.reduce((s, l) => s + l.price * l.quantity - l.discount, 0);
  _orders = _orders.map(o => o.id === orderId ? { ...o, total_amount: total, updated_at: now } : o);

  if (li) {
    _events = [
      { id: `ev-${nextEvId++}`, order_id: orderId, event_type: 'work_removed', description: 'Удалена позиция', user_name: userName, created_at: now, details: li.name, color: 'destructive' },
      ..._events,
    ];
  }
}

export function addOrderPayment(orderId: string, amount: number, cashboxId: string, userName: string) {
  const now = new Date().toISOString();
  _orders = _orders.map(o => o.id === orderId ? { ...o, paid_amount: o.paid_amount + amount, updated_at: now } : o);

  // Add cash transaction
  const tx: CashTransaction = {
    id: `ct-${nextTxId++}`,
    cashbox_id: cashboxId,
    type: 'income',
    amount,
    article: 'Оплата ремонта',
    counterparty_name: _orders.find(o => o.id === orderId)?.counterparty_name,
    responsible_name: userName,
    description: `Оплата по заказу ${_orders.find(o => o.id === orderId)?.order_number}`,
    created_at: now,
  };
  _transactions = [tx, ..._transactions];

  // Update cashbox
  _cashboxes = _cashboxes.map(c => c.id === cashboxId ? { ...c, cash_amount: c.cash_amount + amount, total: c.total + amount } : c);

  _events = [
    { id: `ev-${nextEvId++}`, order_id: orderId, event_type: 'payment', description: 'Оплата', user_name: userName, created_at: now, details: `Сумма: ${amount.toFixed(2)}\nОплата: Наличными\nСотрудник: ${userName}`, color: 'payment' },
    ..._events,
  ];
}

export function addOrderComment(orderId: string, text: string, userName: string) {
  const now = new Date().toISOString();
  _events = [
    { id: `ev-${nextEvId++}`, order_id: orderId, event_type: 'comment', description: 'Комментарий', user_name: userName, created_at: now, details: text, color: 'info' },
    ..._events,
  ];
}

export function addCashOperation(cashboxId: string, type: 'income' | 'expense' | 'transfer', amount: number, article: string, comment: string, userName: string, targetCashboxId?: string) {
  const now = new Date().toISOString();

  if (type === 'transfer' && targetCashboxId) {
    _cashboxes = _cashboxes.map(c => {
      if (c.id === cashboxId) return { ...c, cash_amount: c.cash_amount - amount, total: c.total - amount };
      if (c.id === targetCashboxId) return { ...c, cash_amount: c.cash_amount + amount, total: c.total + amount };
      return c;
    });
    _transactions = [
      { id: `ct-${nextTxId++}`, cashbox_id: cashboxId, type: 'transfer', amount, article: article || 'Перевод между кассами', responsible_name: userName, description: comment, created_at: now },
      ..._transactions,
    ];
  } else if (type === 'income') {
    _cashboxes = _cashboxes.map(c => c.id === cashboxId ? { ...c, cash_amount: c.cash_amount + amount, total: c.total + amount } : c);
    _transactions = [
      { id: `ct-${nextTxId++}`, cashbox_id: cashboxId, type: 'income', amount, article, responsible_name: userName, description: comment, created_at: now },
      ..._transactions,
    ];
  } else {
    _cashboxes = _cashboxes.map(c => c.id === cashboxId ? { ...c, cash_amount: c.cash_amount - amount, total: c.total - amount } : c);
    _transactions = [
      { id: `ct-${nextTxId++}`, cashbox_id: cashboxId, type: 'expense', amount, article, responsible_name: userName, description: comment, created_at: now },
      ..._transactions,
    ];
  }
}

export function addSaleTransaction(amount: number, cashboxId: string, counterpartyName: string, userName: string) {
  const now = new Date().toISOString();
  _cashboxes = _cashboxes.map(c => c.id === cashboxId ? { ...c, cash_amount: c.cash_amount + amount, total: c.total + amount } : c);
  _transactions = [
    { id: `ct-${nextTxId++}`, cashbox_id: cashboxId, type: 'income', amount, article: 'Продажа товара', counterparty_name: counterpartyName || undefined, responsible_name: userName, description: 'Продажа', created_at: now },
    ..._transactions,
  ];
}
