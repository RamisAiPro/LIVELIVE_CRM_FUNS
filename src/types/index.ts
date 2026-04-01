// ===== ENUMS =====
export type AppRole = 'owner' | 'admin' | 'manager' | 'engineer' | 'cashier' | 'marketer' | 'accountant' | 'operator' | 'observer';

export const ROLE_LABELS: Record<AppRole, string> = {
  owner: 'Генеральный директор',
  admin: 'Администратор',
  manager: 'Менеджер приемки',
  engineer: 'Мастер / Инженер',
  cashier: 'Кассир / Продавец',
  marketer: 'Маркетолог',
  accountant: 'Бухгалтер',
  operator: 'Оператор',
  observer: 'Наблюдатель',
};

export type OrderStatus =
  | 'service_center_new' | 'in_transit'
  | 'in_progress' | 'out_for_parts' | 'in_progress_sd' | 'service_center_work' | 'waiting_parts'
  | 'callback' | 'debt'
  | 'closed' | 'refused' | 'warehouse';

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  service_center_new: 'Сервисный Центр',
  in_transit: 'В пути',
  in_progress: 'В работе',
  out_for_parts: 'Вышел за ЗПЧ',
  in_progress_sd: 'В работе СД',
  service_center_work: 'Сервисный Центр',
  waiting_parts: 'Ожидание ЗПЧ',
  callback: 'Прозвон',
  debt: 'Долг',
  closed: 'Закрыт',
  refused: 'Отказ',
  warehouse: 'Склад',
};

export const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  service_center_new: 'status-service-center',
  in_transit: 'status-in-transit',
  in_progress: 'status-in-progress',
  out_for_parts: 'status-out-for-parts',
  in_progress_sd: 'status-in-progress-sd',
  service_center_work: 'status-service-center-work',
  waiting_parts: 'status-waiting-parts',
  callback: 'status-callback',
  debt: 'status-debt',
  closed: 'status-closed',
  refused: 'status-refused',
  warehouse: 'status-warehouse',
};

export interface OrderStatusGroup {
  label: string;
  statuses: OrderStatus[];
}

export const ORDER_STATUS_GROUPS: OrderStatusGroup[] = [
  { label: 'Новые', statuses: ['service_center_new', 'in_transit'] },
  { label: 'В работе', statuses: ['in_progress', 'out_for_parts', 'in_progress_sd', 'service_center_work', 'waiting_parts'] },
  { label: 'Отложенные', statuses: ['callback', 'debt'] },
  { label: 'Выданные', statuses: ['closed', 'refused', 'warehouse'] },
];

export type TaskStatus = 'new' | 'in_progress' | 'deferred' | 'completed';

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  new: 'Новые',
  in_progress: 'В работе',
  deferred: 'Отложенные',
  completed: 'Завершенные',
};

export type CounterpartyType = 'individual' | 'legal_entity' | 'supplier';

export const COUNTERPARTY_TYPE_LABELS: Record<CounterpartyType, string> = {
  individual: 'Частное лицо',
  legal_entity: 'Юр. лицо',
  supplier: 'Поставщик',
};

export type LineItemType = 'work' | 'product' | 'service';

export type TransactionType = 'income' | 'expense' | 'transfer';

export type PayrollEntryType = 'salary' | 'bonus' | 'penalty' | 'auto_accrual';

// ===== INTERFACES =====
export interface Organization {
  id: string;
  name: string;
  inn?: string;
  phone?: string;
  email?: string;
  address?: string;
  created_at: string;
}

export interface Location {
  id: string;
  organization_id: string;
  name: string;
  address?: string;
  phone?: string;
  is_active: boolean;
}

export interface User {
  id: string;
  organization_id: string;
  full_name: string;
  email: string;
  phone?: string;
  avatar_url?: string;
  roles: AppRole[];
  location_ids: string[];
  is_active: boolean;
}

export interface Counterparty {
  id: string;
  organization_id: string;
  type: CounterpartyType;
  name: string;
  phone?: string;
  email?: string;
  address?: string;
  ad_source_id?: string;
  ad_source_name?: string;
  notes?: string;
  manager_name?: string;
  created_at: string;
}

export interface AdSource {
  id: string;
  name: string;
  is_active: boolean;
}

export interface DeviceType {
  id: string;
  name: string;
}

export interface DeviceBrand {
  id: string;
  name: string;
}

export interface ServiceOrder {
  id: string;
  order_number: string;
  organization_id: string;
  location_id: string;
  status: OrderStatus;
  order_type: string;
  counterparty_id: string;
  counterparty_name: string;
  counterparty_phone: string;
  counterparty_address?: string;
  device_type: string;
  device_brand?: string;
  device_model?: string;
  serial_number?: string;
  appearance?: string;
  equipment?: string;
  failure_description: string;
  verdict?: string;
  manager_id: string;
  manager_name: string;
  engineer_id?: string;
  engineer_name?: string;
  ad_source?: string;
  deadline?: string;
  total_amount: number;
  discount: number;
  paid_amount: number;
  created_at: string;
  updated_at: string;
  issued_at?: string;
  photos: string[];
  city?: string;
  street?: string;
  house?: string;
  apartment?: string;
  entrance?: string;
  floor?: string;
}

export interface OrderStatusHistory {
  id: string;
  order_id: string;
  old_status: OrderStatus | null;
  new_status: OrderStatus;
  changed_by: string;
  changed_at: string;
  comment?: string;
}

export interface OrderEvent {
  id: string;
  order_id: string;
  event_type: string;
  description: string;
  user_name: string;
  created_at: string;
  details?: string;
  color?: string;
}

export interface OrderLineItem {
  id: string;
  order_id: string;
  type: LineItemType;
  name: string;
  quantity: number;
  price: number;
  cost_price: number;
  discount: number;
  warranty_days: number;
  engineer_percent: number;
  engineer_id?: string;
  engineer_name?: string;
}

export interface Product {
  id: string;
  organization_id: string;
  code: string;
  name: string;
  category?: string;
  price: number;
  cost_price: number;
  quantity: number;
  other_locations_qty: number;
  unit: string;
  is_service: boolean;
}

export interface Task {
  id: string;
  organization_id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  assignee_id: string;
  assignee_name: string;
  watcher_ids: string[];
  deadline?: string;
  overdue_days?: number;
  created_at: string;
  completed_at?: string;
}

export interface Announcement {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  price: number;
  currency: string;
  company: string;
  notes?: string;
  is_published: boolean;
  created_at: string;
}

export interface Cashbox {
  id: string;
  organization_id: string;
  location_id: string;
  location_name: string;
  name: string;
  cash_amount: number;
  account_amount: number;
  total: number;
}

export interface CashTransaction {
  id: string;
  cashbox_id: string;
  type: TransactionType;
  amount: number;
  article: string;
  description?: string;
  counterparty_name?: string;
  responsible_name: string;
  document?: string;
  created_at: string;
}

export interface TransactionArticle {
  id: string;
  name: string;
  type: 'income' | 'expense';
}

export interface KkmDevice {
  id: string;
  name: string;
  kkt_number: string;
  location_id: string;
  location_name: string;
  cashbox_id: string;
  is_configured: boolean;
  integration_status: string;
  license_expiry?: string;
}

export interface PayrollEntry {
  id: string;
  user_id: string;
  user_name: string;
  location_id: string;
  period: string;
  type: PayrollEntryType;
  amount: number;
  description: string;
  created_at: string;
}

export interface CallLog {
  id: string;
  direction: 'incoming' | 'outgoing';
  phone_number: string;
  counterparty_name?: string;
  counterparty_id?: string;
  duration_seconds: number;
  result?: string;
  recording_url?: string;
  order_id?: string;
  user_name: string;
  created_at: string;
}

export interface AdReport {
  id: string;
  source_name: string;
  period_start: string;
  period_end: string;
  orders_count: number;
  orders_percent: number;
  revenue: number;
  gross_profit: number;
}

export interface ReportPreset {
  id: string;
  name: string;
  type: string;
  filters: Record<string, unknown>;
}

export interface SalesReceipt {
  id: string;
  receipt_number: string;
  location_id: string;
  counterparty_id?: string;
  counterparty_name?: string;
  items: SalesReceiptItem[];
  total_amount: number;
  payment_method: string;
  cashier_name: string;
  created_at: string;
}

export interface SalesReceiptItem {
  id: string;
  product_id: string;
  product_name: string;
  quantity: number;
  price: number;
  discount: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  is_read: boolean;
  type: 'info' | 'warning' | 'error' | 'success';
  created_at: string;
}

// ===== RBAC =====
export interface RBACPermissions {
  modules: string[];
  can_create_orders: boolean;
  can_edit_orders: boolean;
  can_delete_orders: boolean;
  can_change_status: boolean;
  can_view_finance: boolean;
  can_manage_finance: boolean;
  can_view_salary: boolean;
  can_manage_salary: boolean;
  can_view_reports: boolean;
  can_manage_settings: boolean;
  can_manage_users: boolean;
  can_view_all_locations: boolean;
}

export const ROLE_PERMISSIONS: Record<AppRole, RBACPermissions> = {
  owner: {
    modules: ['dashboard', 'orders', 'sales', 'tasks', 'announcements', 'finance', 'cashboxes', 'salary', 'transactions', 'analytics', 'reports', 'calls', 'ads', 'counterparties', 'settings', 'notifications', 'help'],
    can_create_orders: true, can_edit_orders: true, can_delete_orders: true, can_change_status: true,
    can_view_finance: true, can_manage_finance: true, can_view_salary: true, can_manage_salary: true,
    can_view_reports: true, can_manage_settings: true, can_manage_users: true, can_view_all_locations: true,
  },
  admin: {
    modules: ['dashboard', 'orders', 'sales', 'tasks', 'announcements', 'finance', 'cashboxes', 'salary', 'transactions', 'analytics', 'reports', 'calls', 'ads', 'counterparties', 'settings', 'notifications', 'help'],
    can_create_orders: true, can_edit_orders: true, can_delete_orders: true, can_change_status: true,
    can_view_finance: true, can_manage_finance: true, can_view_salary: true, can_manage_salary: true,
    can_view_reports: true, can_manage_settings: true, can_manage_users: true, can_view_all_locations: true,
  },
  manager: {
    modules: ['dashboard', 'orders', 'sales', 'tasks', 'announcements', 'counterparties', 'notifications', 'help'],
    can_create_orders: true, can_edit_orders: true, can_delete_orders: false, can_change_status: true,
    can_view_finance: false, can_manage_finance: false, can_view_salary: false, can_manage_salary: false,
    can_view_reports: false, can_manage_settings: false, can_manage_users: false, can_view_all_locations: false,
  },
  engineer: {
    modules: ['dashboard', 'orders', 'tasks', 'announcements', 'notifications', 'help'],
    can_create_orders: false, can_edit_orders: true, can_delete_orders: false, can_change_status: true,
    can_view_finance: false, can_manage_finance: false, can_view_salary: false, can_manage_salary: false,
    can_view_reports: false, can_manage_settings: false, can_manage_users: false, can_view_all_locations: false,
  },
  cashier: {
    modules: ['dashboard', 'orders', 'sales', 'finance', 'cashboxes', 'transactions', 'notifications', 'help'],
    can_create_orders: true, can_edit_orders: false, can_delete_orders: false, can_change_status: false,
    can_view_finance: true, can_manage_finance: true, can_view_salary: false, can_manage_salary: false,
    can_view_reports: false, can_manage_settings: false, can_manage_users: false, can_view_all_locations: false,
  },
  marketer: {
    modules: ['dashboard', 'analytics', 'reports', 'ads', 'calls', 'counterparties', 'notifications', 'help'],
    can_create_orders: false, can_edit_orders: false, can_delete_orders: false, can_change_status: false,
    can_view_finance: false, can_manage_finance: false, can_view_salary: false, can_manage_salary: false,
    can_view_reports: true, can_manage_settings: false, can_manage_users: false, can_view_all_locations: true,
  },
  accountant: {
    modules: ['dashboard', 'finance', 'cashboxes', 'salary', 'transactions', 'analytics', 'reports', 'notifications', 'help'],
    can_create_orders: false, can_edit_orders: false, can_delete_orders: false, can_change_status: false,
    can_view_finance: true, can_manage_finance: true, can_view_salary: true, can_manage_salary: true,
    can_view_reports: true, can_manage_settings: false, can_manage_users: false, can_view_all_locations: true,
  },
  operator: {
    modules: ['dashboard', 'orders', 'calls', 'counterparties', 'notifications', 'help'],
    can_create_orders: true, can_edit_orders: false, can_delete_orders: false, can_change_status: false,
    can_view_finance: false, can_manage_finance: false, can_view_salary: false, can_manage_salary: false,
    can_view_reports: false, can_manage_settings: false, can_manage_users: false, can_view_all_locations: false,
  },
  observer: {
    modules: ['dashboard', 'orders', 'analytics', 'reports', 'notifications', 'help'],
    can_create_orders: false, can_edit_orders: false, can_delete_orders: false, can_change_status: false,
    can_view_finance: true, can_manage_finance: false, can_view_salary: false, can_manage_salary: false,
    can_view_reports: true, can_manage_settings: false, can_manage_users: false, can_view_all_locations: true,
  },
};
