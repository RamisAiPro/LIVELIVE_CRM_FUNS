import type {
  Organization, Location, User, Counterparty, AdSource, DeviceType, DeviceBrand,
  ServiceOrder, OrderStatusHistory, OrderEvent, OrderLineItem, Product, Task,
  Announcement, Cashbox, CashTransaction, TransactionArticle, KkmDevice,
  PayrollEntry, CallLog, AdReport, Notification, SalesReceipt
} from '@/types';

export const mockOrganization: Organization = {
  id: 'org-1', name: 'СвояCRM\'ка', inn: '7701234567',
  phone: '+7 (918) 884-84-92', email: 'info@svoyacrm.ru',
  address: 'г. Краснодар, ул. Красная, 15', created_at: '2024-01-01T00:00:00Z',
};

export const mockLocations: Location[] = [
  { id: 'loc-1', organization_id: 'org-1', name: 'Краснодар', address: 'ул. Красная, 15', phone: '+7 (918) 884-84-92', is_active: true },
  { id: 'loc-2', organization_id: 'org-1', name: 'Ставрополь', address: 'ул. Ставропольская, 100', phone: '+7 (988) 863-84-44', is_active: true },
  { id: 'loc-3', organization_id: 'org-1', name: 'Симферополь', address: '', phone: '', is_active: true },
];

export const mockUsers: User[] = [
  { id: 'u-1', organization_id: 'org-1', full_name: 'Шамсутдинов Рамис', email: '123@321.com', phone: '+7 (918) 000-00-01', roles: ['owner'], location_ids: ['loc-1', 'loc-2'], is_active: true },
  { id: 'u-2', organization_id: 'org-1', full_name: 'Сванидзе Наиль', email: 'nail@service.ru', phone: '+7 (918) 000-00-02', roles: ['manager'], location_ids: ['loc-1'], is_active: true },
  { id: 'u-3', organization_id: 'org-1', full_name: 'Зинченко Андрей', email: 'andrey@service.ru', phone: '+7 (918) 000-00-03', roles: ['engineer'], location_ids: ['loc-1', 'loc-2'], is_active: true },
  { id: 'u-4', organization_id: 'org-1', full_name: 'Иванова Мария', email: 'maria@service.ru', phone: '+7 (918) 000-00-04', roles: ['cashier'], location_ids: ['loc-1'], is_active: true },
  { id: 'u-5', organization_id: 'org-1', full_name: 'Петров Дмитрий', email: 'dmitry@service.ru', phone: '+7 (918) 000-00-05', roles: ['marketer'], location_ids: ['loc-1', 'loc-2'], is_active: true },
];

export const mockAdSources: AdSource[] = [
  { id: 'ad-1', name: 'Яндекс', is_active: true },
  { id: 'ad-2', name: '2GIS', is_active: true },
  { id: 'ad-3', name: 'Рекомендация', is_active: true },
  { id: 'ad-4', name: 'Сайт', is_active: true },
  { id: 'ad-5', name: 'Авито', is_active: true },
  { id: 'ad-6', name: 'Андрей', is_active: true },
];

export const mockDeviceTypes: DeviceType[] = [
  { id: 'dt-1', name: 'Телевизор' }, { id: 'dt-2', name: 'Стиральная машина' },
  { id: 'dt-3', name: 'Холодильник' }, { id: 'dt-4', name: 'Компьютер' },
  { id: 'dt-5', name: 'Роутер' }, { id: 'dt-6', name: 'Принтер' },
  { id: 'dt-7', name: 'Усилитель' }, { id: 'dt-8', name: 'Морозильная камера' },
  { id: 'dt-9', name: 'Музыкальная колонка' }, { id: 'dt-10', name: 'Шлифовальная машинка' },
  { id: 'dt-11', name: 'Электрическая плита' }, { id: 'dt-12', name: 'Микроволновка' },
  { id: 'dt-13', name: 'Ноутбук' },
];

export const mockDeviceBrands: DeviceBrand[] = [
  { id: 'db-1', name: 'Samsung' }, { id: 'db-2', name: 'LG' },
  { id: 'db-3', name: 'Sony' }, { id: 'db-4', name: 'Philips' },
  { id: 'db-5', name: 'Bosch' }, { id: 'db-6', name: 'Akai' },
  { id: 'db-7', name: 'Panasonic' },
];

export const mockCounterparties: Counterparty[] = [
  { id: 'cp-1', organization_id: 'org-1', type: 'individual', name: 'Елена', phone: '+7 (961) 457-77-91', address: 'Ставрополь, Тухачевского 26/9', manager_name: 'Сванидзе Наиль', created_at: '2024-06-01' },
  { id: 'cp-2', organization_id: 'org-1', type: 'individual', name: 'дмитрий', phone: '+7 (918) 870-80-07', manager_name: 'Сванидзе Наиль', created_at: '2024-07-15' },
  { id: 'cp-3', organization_id: 'org-1', type: 'individual', name: 'Ксения', phone: '+7 (988) 601-30-19', manager_name: 'Сванидзе Наиль', created_at: '2024-08-01' },
  { id: 'cp-4', organization_id: 'org-1', type: 'individual', name: 'Александр', phone: '+7 (906) 426-36-61', manager_name: 'Сванидзе Наиль', created_at: '2024-08-15' },
  { id: 'cp-5', organization_id: 'org-1', type: 'individual', name: 'Сергей', phone: '+7 (928) 302-87-48', manager_name: 'Сванидзе Наиль', created_at: '2024-09-01' },
  { id: 'cp-6', organization_id: 'org-1', type: 'individual', name: 'Лилия Александровна', phone: '+7 (962) 451-87-44', manager_name: 'Сванидзе Наиль', created_at: '2024-09-15' },
  { id: 'cp-7', organization_id: 'org-1', type: 'individual', name: 'сергей', phone: '+7 (908) 493-79-65', manager_name: 'Сванидзе Наиль', created_at: '2024-10-01' },
  { id: 'cp-8', organization_id: 'org-1', type: 'individual', name: 'Евгения', phone: '+7 (962) 450-80-04', manager_name: 'Сванидзе Наиль', created_at: '2024-10-15' },
  { id: 'cp-9', organization_id: 'org-1', type: 'individual', name: 'Василий', phone: '+7 (968) 268-32-54', manager_name: 'Сванидзе Наиль', created_at: '2024-11-01' },
  { id: 'cp-10', organization_id: 'org-1', type: 'individual', name: 'Валерий', phone: '+7 (918) 778-11-85', manager_name: 'Сванидзе Наиль', created_at: '2024-11-15' },
  { id: 'cp-11', organization_id: 'org-1', type: 'individual', name: 'Ирина', phone: '+7 (905) 449-78-95', manager_name: 'Сванидзе Наиль', created_at: '2024-12-01' },
  { id: 'cp-12', organization_id: 'org-1', type: 'individual', name: 'Юрий', phone: '+7 (968) 267-31-12', manager_name: 'Сванидзе Наиль', created_at: '2024-12-15' },
  { id: 'cp-13', organization_id: 'org-1', type: 'individual', name: 'Елена', phone: '+7 (968) 281-70-10', manager_name: 'Сванидзе Наиль', created_at: '2025-01-01' },
  { id: 'cp-14', organization_id: 'org-1', type: 'individual', name: 'Лидия Михайловна', phone: '', manager_name: 'Сванидзе Наиль', created_at: '2025-01-15' },
  { id: 'cp-15', organization_id: 'org-1', type: 'legal_entity', name: 'ИП Федяков Сергей Александрович', phone: '+7 (918) 100-00-01', created_at: '2024-05-01' },
  { id: 'cp-16', organization_id: 'org-1', type: 'supplier', name: 'ИП Гаджиев А.А.', phone: '+7 (918) 200-00-01', created_at: '2024-04-01' },
];

function genOrders(): ServiceOrder[] {
  const orders: ServiceOrder[] = [];
  
  // Match the reference screenshot: СТАБ5612 down to СТАБ5596
  const orderData: Array<{
    num: number; status: ServiceOrder['status']; cp_idx: number; device: string;
    failure: string; amount: number; date: string; brand?: string;
  }> = [
    { num: 5612, status: 'closed', cp_idx: 0, device: 'Принтер', failure: 'не печатает', amount: 350, date: '2026-03-17T14:25:00Z', brand: 'панасоник' },
    { num: 5611, status: 'closed', cp_idx: 0, device: 'Компьютер', failure: 'Не работает(пожилой человек, не смог объяснить)', amount: 6000, date: '2026-03-17T11:26:00Z' },
    { num: 5610, status: 'closed', cp_idx: 1, device: 'Компьютер', failure: 'нет картинки', amount: 750, date: '2026-03-15T13:52:00Z' },
    { num: 5609, status: 'closed', cp_idx: 2, device: 'Холодильник', failure: 'сильно морозит', amount: 1950, date: '2026-03-15T13:42:00Z' },
    { num: 5608, status: 'closed', cp_idx: 3, device: 'Телевизор', failure: 'нет изображения', amount: 500, date: '2026-03-11T11:14:00Z' },
    { num: 5607, status: 'refused', cp_idx: 4, device: 'Ноутбук', failure: 'Синий экран', amount: 0, date: '2026-03-10T11:09:00Z' },
    { num: 5605, status: 'closed', cp_idx: 5, device: 'Стиральная машина', failure: 'заклинил барабан', amount: 4100, date: '2026-03-07T12:29:00Z' },
    { num: 5604, status: 'closed', cp_idx: 6, device: 'Принтер', failure: 'не печатает', amount: 750, date: '2026-03-06T11:22:00Z' },
    { num: 5603, status: 'closed', cp_idx: 7, device: 'Микроволновка', failure: 'Не работает', amount: 250, date: '2026-03-05T12:47:00Z' },
    { num: 5602, status: 'closed', cp_idx: 8, device: 'Телевизор', failure: 'нет изображения', amount: 250, date: '2026-03-05T12:44:00Z' },
    { num: 5601, status: 'closed', cp_idx: 9, device: 'Телевизор', failure: 'Настроить', amount: 5500, date: '2026-03-03T13:15:00Z' },
    { num: 5599, status: 'closed', cp_idx: 10, device: 'Компьютер', failure: 'Не включается', amount: 12780, date: '2026-03-01T11:17:00Z' },
    { num: 5598, status: 'closed', cp_idx: 11, device: 'Компьютер', failure: 'Не включается', amount: 9675, date: '2026-03-01T11:15:00Z' },
    { num: 5597, status: 'refused', cp_idx: 12, device: 'пм', failure: 'Е9', amount: 0, date: '2026-02-24T18:59:00Z' },
    { num: 5596, status: 'refused', cp_idx: 13, device: 'см', failure: 'набирает и сливает воду', amount: 0, date: '2026-02-24T18:50:00Z' },
  ];

  // Also add some in_progress, ready, new orders
  const additionalOrders: Array<{
    num: number; status: ServiceOrder['status']; cp_idx: number; device: string;
    failure: string; amount: number; date: string;
  }> = [
    { num: 5615, status: 'service_center_new', cp_idx: 0, device: 'Принтер', failure: 'Не печатает', amount: 0, date: '2026-03-19T10:00:00Z' },
    { num: 5614, status: 'in_transit', cp_idx: 2, device: 'Холодильник', failure: 'Не морозит', amount: 0, date: '2026-03-18T15:00:00Z' },
    { num: 5613, status: 'in_progress', cp_idx: 3, device: 'Телевизор', failure: 'нет изображения', amount: 1500, date: '2026-03-18T10:00:00Z' },
    { num: 5606, status: 'out_for_parts', cp_idx: 5, device: 'Стиральная машина', failure: 'течет', amount: 2000, date: '2026-03-08T09:00:00Z' },
    { num: 5600, status: 'waiting_parts', cp_idx: 8, device: 'Компьютер', failure: 'Не включается', amount: 3500, date: '2026-03-02T14:00:00Z' },
    { num: 5595, status: 'callback', cp_idx: 1, device: 'Принтер', failure: 'Замятие бумаги', amount: 800, date: '2026-02-20T11:00:00Z' },
    { num: 5594, status: 'debt', cp_idx: 4, device: 'Ноутбук', failure: 'Не заряжается', amount: 2500, date: '2026-02-18T09:30:00Z' },
    { num: 5593, status: 'warehouse', cp_idx: 6, device: 'Принтер', failure: 'Не сканирует', amount: 450, date: '2026-02-15T10:00:00Z' },
    { num: 5592, status: 'closed', cp_idx: 7, device: 'Микроволновка', failure: 'Искрит', amount: 1200, date: '2026-02-12T11:00:00Z' },
    { num: 5591, status: 'closed', cp_idx: 9, device: 'Телевизор', failure: 'Полосы на экране', amount: 3000, date: '2026-02-10T14:00:00Z' },
  ];

  const allData = [...additionalOrders, ...orderData];

  for (const d of allData) {
    const cp = mockCounterparties[d.cp_idx % mockCounterparties.length];
    orders.push({
      id: `ord-${d.num}`,
      order_number: `СТАБ${d.num}`,
      organization_id: 'org-1',
      location_id: d.num % 2 === 0 ? 'loc-1' : 'loc-2',
      status: d.status,
      order_type: 'Впервые',
      counterparty_id: cp.id,
      counterparty_name: cp.name,
      counterparty_phone: cp.phone || '',
      counterparty_address: cp.address,
      device_type: d.device,
      device_brand: (d as any).brand,
      failure_description: d.failure,
      manager_id: 'u-2',
      manager_name: 'Сванидзе Наиль',
      engineer_id: !['service_center_new', 'in_transit'].includes(d.status) ? 'u-3' : undefined,
      engineer_name: !['service_center_new', 'in_transit'].includes(d.status) ? 'Зинченко Андрей' : undefined,
      ad_source: mockAdSources[Math.floor(Math.random() * mockAdSources.length)].name,
      total_amount: d.amount,
      discount: d.num === 5612 ? 350 : 0,
      paid_amount: ['closed', 'refused', 'warehouse'].includes(d.status) ? d.amount : 0,
      created_at: d.date,
      updated_at: d.date,
      photos: [],
      city: cp.address?.split(',')[0] || 'Ставрополь',
      street: 'Тухачевского',
      house: '26/9',
      apartment: '111',
      entrance: '1',
      floor: '1',
    });
  }

  return orders.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
}

export const mockOrders: ServiceOrder[] = genOrders();

// Generate events per order for timeline
function genOrderEvents(): OrderEvent[] {
  const events: OrderEvent[] = [];
  let evId = 1;
  
  for (const order of mockOrders) {
    const t = order.created_at;
    events.push({
      id: `ev-${evId++}`, order_id: order.id, event_type: 'status_change',
      description: 'Ожидает', user_name: order.manager_name, created_at: t,
      color: 'warning',
    });
    events.push({
      id: `ev-${evId++}`, order_id: order.id, event_type: 'work_added',
      description: 'Добавлена работа', user_name: order.manager_name, created_at: t,
      details: '% мастера\n1 x 0.00 руб\nМастер: ' + order.manager_name,
      color: 'success',
    });
    events.push({
      id: `ev-${evId++}`, order_id: order.id, event_type: 'work_added',
      description: 'Добавлена работа', user_name: order.manager_name, created_at: t,
      details: 'Касса\n1 x 0.00 руб\nМастер: ' + order.manager_name,
      color: 'success',
    });

    if (order.total_amount > 0) {
      events.push({
        id: `ev-${evId++}`, order_id: order.id, event_type: 'work_changed',
        description: 'Изменена работа', user_name: order.manager_name, created_at: t,
        details: 'Касса\nНовая цена: ' + order.total_amount,
        color: 'warning',
      });
      events.push({
        id: `ev-${evId++}`, order_id: order.id, event_type: 'work_changed',
        description: 'Изменена работа', user_name: order.manager_name, created_at: t,
        details: '% мастера\nЦена без скидки: ' + order.total_amount,
        color: 'warning',
      });
    }

    if (order.verdict) {
      events.push({
        id: `ev-${evId++}`, order_id: order.id, event_type: 'data_changed',
        description: 'Изменены данные по заказу', user_name: order.manager_name, created_at: t,
        details: 'Вердикт: ' + order.verdict + '\nИзменил: ' + order.manager_name,
        color: 'info',
      });
    }

    if (order.status === 'closed') {
      events.push({
        id: `ev-${evId++}`, order_id: order.id, event_type: 'status_change',
        description: 'Закрыт', user_name: order.manager_name, created_at: t,
        color: 'closed',
      });
    }
    if (order.status === 'refused') {
      events.push({
        id: `ev-${evId++}`, order_id: order.id, event_type: 'status_change',
        description: 'Отказ', user_name: order.manager_name, created_at: t,
        color: 'destructive',
      });
    }

    if (order.paid_amount > 0) {
      events.push({
        id: `ev-${evId++}`, order_id: order.id, event_type: 'payment',
        description: 'Оплата', user_name: order.manager_name, created_at: t,
        details: `Сумма: ${order.paid_amount.toFixed(2)}\nОплата: Наличными\nСотрудник: ${order.manager_name}`,
        color: 'payment',
      });
    }
  }
  return events;
}

export const mockOrderEvents: OrderEvent[] = genOrderEvents();

export const mockOrderLineItems: OrderLineItem[] = [];

// Generate line items for orders that have amounts
for (const order of mockOrders) {
  if (order.total_amount > 0) {
    mockOrderLineItems.push({
      id: `li-${order.id}-1`, order_id: order.id, type: 'work', name: '% мастера',
      quantity: 1, price: 0, cost_price: 0, discount: order.discount, warranty_days: 0,
      engineer_percent: 1, engineer_id: 'u-2', engineer_name: order.manager_name,
    });
    mockOrderLineItems.push({
      id: `li-${order.id}-2`, order_id: order.id, type: 'work', name: 'Касса',
      quantity: 1, price: order.total_amount, cost_price: 0, discount: 0, warranty_days: 0,
      engineer_percent: 0, engineer_id: 'u-2', engineer_name: order.manager_name,
    });
  }
}

export const mockProducts: Product[] = [
  { id: 'p-1', organization_id: 'org-1', code: '453', name: 'Автомобильное зарядное устройство 12v Black Edition', price: 0, cost_price: 0, quantity: 0, other_locations_qty: 0, unit: 'шт', category: 'Аксессуары', is_service: false },
  { id: 'p-2', organization_id: 'org-1', code: '692', name: 'Автомобильное зарядное устройство с ЖК-дисплеем 12/24 В (красный)', price: 0, cost_price: 0, quantity: 0, other_locations_qty: 0, unit: 'шт', category: 'Аксессуары', is_service: false },
  { id: 'p-3', organization_id: 'org-1', code: '257', name: 'Автомобильный держатель (магнитный, на липучке, на шарнире) (A530) ASPOR (черный)', price: 0, cost_price: 0, quantity: 0, other_locations_qty: 0, unit: 'шт', category: 'Аксессуары', is_service: false },
  { id: 'p-4', organization_id: 'org-1', code: '900', name: 'Агентское вознаграждение', price: 0, cost_price: 0, quantity: 9998, other_locations_qty: 0, unit: 'шт', category: 'Услуги', is_service: true },
  { id: 'p-5', organization_id: 'org-1', code: '495', name: 'Адаптер Mini DP to HDMI(f) белый', price: 0, cost_price: 0, quantity: 0, other_locations_qty: 0, unit: 'шт', category: 'Запчасти', is_service: false },
  { id: 'p-w-1', organization_id: 'org-1', code: 'W001', name: 'Диагностика', price: 500, cost_price: 0, quantity: 9999, other_locations_qty: 0, unit: 'усл', category: 'Работы', is_service: true },
  { id: 'p-w-2', organization_id: 'org-1', code: 'W002', name: 'Замена экрана', price: 3000, cost_price: 0, quantity: 9999, other_locations_qty: 0, unit: 'усл', category: 'Работы', is_service: true },
  { id: 'p-w-3', organization_id: 'org-1', code: 'W003', name: 'Пайка BGA', price: 2500, cost_price: 0, quantity: 9999, other_locations_qty: 0, unit: 'усл', category: 'Работы', is_service: true },
];

export const mockTasks: Task[] = [
  { id: 't-1', organization_id: 'org-1', title: 'Лизунов ОПЛАЧЕНО (отметить)', status: 'new', assignee_id: 'u-3', assignee_name: 'Зинченко Андрей', watcher_ids: [], created_at: '2026-03-10' },
  { id: 't-2', organization_id: 'org-1', title: 'Отметить "ОПЛАЧЕНО"', status: 'new', assignee_id: 'u-3', assignee_name: 'Зинченко Андрей', watcher_ids: [], deadline: '2025-09-30', overdue_days: 167, created_at: '2025-09-15' },
  { id: 't-3', organization_id: 'org-1', title: 'Отметить "ОПЛАЧЕНО"', status: 'new', assignee_id: 'u-3', assignee_name: 'Зинченко Андрей', watcher_ids: [], deadline: '2025-09-30', overdue_days: 167, created_at: '2025-09-15' },
  { id: 't-4', organization_id: 'org-1', title: 'Выставить Объявления промов', status: 'new', assignee_id: 'u-3', assignee_name: 'Зинченко Андрей', watcher_ids: [], created_at: '2026-03-01' },
  { id: 't-5', organization_id: 'org-1', title: 'оставить отзыв Яндекс: В яндекс картах "Шифт Мастер" Севастополь', status: 'completed', assignee_id: 'u-3', assignee_name: 'Зинченко Андрей', watcher_ids: [], created_at: '2026-04-01', completed_at: '2026-04-04' },
  { id: 't-6', organization_id: 'org-1', title: 'СТАБ1111 Провести', status: 'completed', assignee_id: 'u-3', assignee_name: 'Зинченко Андрей', watcher_ids: [], created_at: '2025-09-06', completed_at: '2025-09-06' },
];

export const mockAnnouncements: Announcement[] = [
  { id: 'an-1', name: '1618A0 контроллер заряда для iPhone 14 / 14 Pro / 14 Plus / 14 Pro Max', quantity: 1, unit: 'шт', price: 550, currency: '₽', company: 'Икс Мобайл', is_published: true, created_at: '2026-03-01' },
  { id: 'an-2', name: '1P-012CJ01-4010 Main от SONY KDL-32R424A ГН', quantity: 1, unit: 'шт', price: 1000, currency: '₽', company: 'ИП Федяков Сергей Александрович', is_published: true, created_at: '2026-03-01' },
  { id: 'an-3', name: '04a4-012x000 TV динамики Toshiba', quantity: 1, unit: 'шт', price: 500, currency: '₽', company: 'ИП Федяков Сергей Александрович', is_published: true, created_at: '2026-03-01' },
  { id: 'an-4', name: 'TSJ411-1 TV динамики Akai LEA-32H50P', quantity: 1, unit: 'шт', price: 500, currency: '₽', company: 'ИП Федяков Сергей Александрович', is_published: true, created_at: '2026-02-15' },
  { id: 'an-5', name: '(3535 2W 6V) светодиод холодный белый SMD 2Вт 6В 3535', quantity: 10, unit: 'шт', price: 200, currency: '₽', company: 'ИП Гаджиев А.А.', is_published: true, created_at: '2026-02-10' },
];

export const mockCashboxes: Cashbox[] = [
  { id: 'cb-1', organization_id: 'org-1', location_id: 'loc-1', location_name: 'Основная', name: 'Касса', cash_amount: 4546.75, account_amount: 0, total: 4546.75 },
  { id: 'cb-2', organization_id: 'org-1', location_id: 'loc-2', location_name: 'Краснодар', name: 'Краснодар', cash_amount: 4863, account_amount: 0, total: 4863 },
];

export const mockTransactionArticles: TransactionArticle[] = [
  { id: 'ta-1', name: 'Оплата ремонта', type: 'income' },
  { id: 'ta-2', name: 'Продажа товара', type: 'income' },
  { id: 'ta-3', name: 'Закупка запчастей', type: 'expense' },
  { id: 'ta-4', name: 'Аренда', type: 'expense' },
  { id: 'ta-5', name: 'Зарплата', type: 'expense' },
  { id: 'ta-6', name: 'Прочие расходы', type: 'expense' },
  { id: 'ta-7', name: 'Возврат', type: 'expense' },
];

export const mockCashTransactions: CashTransaction[] = [
  { id: 'ct-1', cashbox_id: 'cb-1', type: 'income', amount: 1500, article: 'Оплата ремонта', counterparty_name: 'Денис', responsible_name: 'Иванова Мария', created_at: '2026-03-17T10:00:00Z' },
  { id: 'ct-2', cashbox_id: 'cb-1', type: 'expense', amount: 350, article: 'Закупка запчастей', responsible_name: 'Рамис Ш.', created_at: '2026-03-17T09:30:00Z' },
  { id: 'ct-3', cashbox_id: 'cb-2', type: 'income', amount: 2200, article: 'Оплата ремонта', counterparty_name: 'Олег', responsible_name: 'Иванова Мария', created_at: '2026-03-16T15:00:00Z' },
  { id: 'ct-4', cashbox_id: 'cb-1', type: 'transfer', amount: 1000, article: 'Перевод между кассами', responsible_name: 'Рамис Ш.', description: 'На кассу Краснодар', created_at: '2026-03-16T12:00:00Z' },
  { id: 'ct-5', cashbox_id: 'cb-1', type: 'expense', amount: 500, article: 'Аренда', responsible_name: 'Рамис Ш.', created_at: '2026-03-15T10:00:00Z' },
];

export const mockKkmDevices: KkmDevice[] = [
  { id: 'kkm-1', name: 'АТОЛ 91Ф', kkt_number: '00108221009445', location_id: 'loc-1', location_name: 'Основная', cashbox_id: 'cb-1', is_configured: false, integration_status: 'KkmServer — не настроен' },
];

export const mockPayrollEntries: PayrollEntry[] = [
  { id: 'pr-1', user_id: 'u-3', user_name: 'Зинченко Андрей', location_id: 'loc-1', period: '2026-03', type: 'auto_accrual', amount: 12500, description: 'Начисления за работы (март)', created_at: '2026-03-15' },
  { id: 'pr-2', user_id: 'u-3', user_name: 'Зинченко Андрей', location_id: 'loc-1', period: '2026-03', type: 'bonus', amount: 2000, description: 'Премия за качество', created_at: '2026-03-10' },
  { id: 'pr-3', user_id: 'u-4', user_name: 'Иванова Мария', location_id: 'loc-1', period: '2026-03', type: 'salary', amount: 25000, description: 'Оклад', created_at: '2026-03-01' },
  { id: 'pr-4', user_id: 'u-2', user_name: 'Сванидзе Наиль', location_id: 'loc-1', period: '2026-03', type: 'salary', amount: 30000, description: 'Оклад', created_at: '2026-03-01' },
];

export const mockCallLogs: CallLog[] = [
  { id: 'cl-1', direction: 'incoming', phone_number: '+7 (978) 547-91-80', counterparty_name: 'Азиз', counterparty_id: 'cp-1', duration_seconds: 124, result: 'Создан заказ', user_name: 'Сванидзе Наиль', created_at: '2026-03-17T10:30:00Z' },
  { id: 'cl-2', direction: 'outgoing', phone_number: '+7 (988) 863-84-44', counterparty_name: 'Денис', counterparty_id: 'cp-2', duration_seconds: 67, result: 'Уведомление о готовности', user_name: 'Сванидзе Наиль', created_at: '2026-03-17T09:15:00Z' },
  { id: 'cl-3', direction: 'incoming', phone_number: '+7 (962) 492-32-66', counterparty_name: 'Владимир', counterparty_id: 'cp-3', duration_seconds: 0, result: 'Пропущенный', user_name: '', created_at: '2026-03-16T18:00:00Z' },
  { id: 'cl-4', direction: 'incoming', phone_number: '+7 (900) 111-22-33', duration_seconds: 45, result: 'Консультация', user_name: 'Сванидзе Наиль', created_at: '2026-03-16T14:00:00Z' },
];

export const mockAdReports: AdReport[] = [
  { id: 'ar-1', source_name: 'Яндекс', period_start: '2026-03-01', period_end: '2026-03-17', orders_count: 12, orders_percent: 30, revenue: 45000, gross_profit: 28000 },
  { id: 'ar-2', source_name: '2GIS', period_start: '2026-03-01', period_end: '2026-03-17', orders_count: 8, orders_percent: 20, revenue: 32000, gross_profit: 18000 },
  { id: 'ar-3', source_name: 'Рекомендация', period_start: '2026-03-01', period_end: '2026-03-17', orders_count: 15, orders_percent: 37.5, revenue: 55000, gross_profit: 38000 },
  { id: 'ar-4', source_name: 'Сайт', period_start: '2026-03-01', period_end: '2026-03-17', orders_count: 3, orders_percent: 7.5, revenue: 12000, gross_profit: 7500 },
  { id: 'ar-5', source_name: 'Авито', period_start: '2026-03-01', period_end: '2026-03-17', orders_count: 2, orders_percent: 5, revenue: 8000, gross_profit: 5000 },
];

export const mockNotifications: Notification[] = [
  { id: 'n-1', title: 'Новый заказ', message: 'Создан заказ СТАБ5611 от клиента', is_read: false, type: 'info', created_at: '2026-03-17T11:26:00Z' },
  { id: 'n-2', title: 'Заказ просрочен', message: 'Заказ СТАБ5588 просрочен на 22 дня', is_read: false, type: 'warning', created_at: '2026-03-17T08:00:00Z' },
  { id: 'n-3', title: 'Оплата получена', message: 'Поступила оплата 1500₽ по заказу СТАБ5500', is_read: true, type: 'success', created_at: '2026-03-16T15:00:00Z' },
];

export const mockSalesReceipts: SalesReceipt[] = [];
