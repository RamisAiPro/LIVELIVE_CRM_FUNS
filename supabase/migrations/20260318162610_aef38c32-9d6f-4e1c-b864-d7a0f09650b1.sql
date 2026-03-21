
-- ================================================
-- CRM/ERP LiveSklad — Full Database Schema
-- ================================================

-- Enum types
CREATE TYPE public.app_role AS ENUM ('owner', 'admin', 'manager', 'engineer', 'cashier', 'marketer', 'accountant', 'operator', 'observer');
CREATE TYPE public.order_status_enum AS ENUM ('new', 'in_progress', 'pending', 'ready', 'issued', 'cancelled', 'closed');
CREATE TYPE public.task_status_enum AS ENUM ('new', 'in_progress', 'deferred', 'completed');
CREATE TYPE public.counterparty_type_enum AS ENUM ('individual', 'legal_entity', 'supplier', 'partner', 'employee');
CREATE TYPE public.line_item_type_enum AS ENUM ('work', 'product', 'service', 'system', 'master_accrual', 'discount');
CREATE TYPE public.transaction_direction AS ENUM ('income', 'expense', 'transfer');
CREATE TYPE public.payroll_entry_type_enum AS ENUM ('salary', 'bonus', 'penalty', 'auto_accrual');
CREATE TYPE public.call_direction AS ENUM ('incoming', 'outgoing');
CREATE TYPE public.contact_type_enum AS ENUM ('phone', 'email', 'telegram', 'whatsapp');
CREATE TYPE public.address_type_enum AS ENUM ('home', 'work', 'delivery', 'other');

-- 1. Organizations
CREATE TABLE public.organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  legal_name TEXT,
  tax_id TEXT,
  phone TEXT,
  email TEXT,
  address TEXT,
  timezone TEXT DEFAULT 'Europe/Moscow',
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "orgs_select" ON public.organizations FOR SELECT TO authenticated USING (true);

-- 2. Locations
CREATE TABLE public.locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  city TEXT,
  address TEXT,
  phone TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.locations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "locations_select" ON public.locations FOR SELECT TO authenticated USING (true);
CREATE INDEX idx_locations_org ON public.locations(organization_id, is_active);

-- 3. Profiles
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  avatar_url TEXT,
  employee_code TEXT,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "profiles_select" ON public.profiles FOR SELECT TO authenticated USING (true);

-- 4. User Roles
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  role app_role NOT NULL,
  UNIQUE(user_id, role)
);
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "user_roles_select" ON public.user_roles FOR SELECT TO authenticated USING (true);

-- 5. User Locations
CREATE TABLE public.user_locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  location_id UUID NOT NULL REFERENCES public.locations(id) ON DELETE CASCADE,
  is_default BOOLEAN DEFAULT false,
  UNIQUE(user_id, location_id)
);
ALTER TABLE public.user_locations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "user_locations_select" ON public.user_locations FOR SELECT TO authenticated USING (true);

-- 6. UI Themes
CREATE TABLE public.ui_themes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  mode TEXT DEFAULT 'light',
  accent_color TEXT,
  menu_color TEXT,
  is_system BOOLEAN DEFAULT false,
  config_json JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.ui_themes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ui_themes_select" ON public.ui_themes FOR SELECT TO authenticated USING (true);

-- 7. User UI Preferences
CREATE TABLE public.user_ui_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE UNIQUE,
  theme_id UUID REFERENCES public.ui_themes(id),
  menu_position TEXT DEFAULT 'left',
  font_scale NUMERIC DEFAULT 1.0,
  auto_theme BOOLEAN DEFAULT false,
  compact_mode BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.user_ui_preferences ENABLE ROW LEVEL SECURITY;
CREATE POLICY "user_prefs_select" ON public.user_ui_preferences FOR SELECT TO authenticated USING (true);

-- 8. Notifications
CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  type TEXT DEFAULT 'info',
  title TEXT NOT NULL,
  body TEXT,
  entity_type TEXT,
  entity_id UUID,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "notifications_select" ON public.notifications FOR SELECT TO authenticated USING (true);
CREATE INDEX idx_notifications_user ON public.notifications(user_id, is_read, created_at DESC);

-- 9. Audit Events
CREATE TABLE public.audit_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.profiles(id),
  entity_type TEXT NOT NULL,
  entity_id UUID,
  action TEXT NOT NULL,
  payload_json JSONB DEFAULT '{}'::jsonb,
  ip_address TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.audit_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "audit_select" ON public.audit_events FOR SELECT TO authenticated USING (true);
CREATE INDEX idx_audit_entity ON public.audit_events(entity_type, entity_id);
CREATE INDEX idx_audit_org ON public.audit_events(organization_id, created_at DESC);

-- 10. Ad Sources
CREATE TABLE public.ad_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  channel_type TEXT,
  is_active BOOLEAN DEFAULT true,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.ad_sources ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ad_sources_select" ON public.ad_sources FOR SELECT TO authenticated USING (true);

-- 11. Counterparties
CREATE TABLE public.counterparties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  type counterparty_type_enum NOT NULL DEFAULT 'individual',
  full_name TEXT NOT NULL,
  short_name TEXT,
  display_name TEXT,
  phone_primary TEXT,
  email_primary TEXT,
  birth_date DATE,
  age_group TEXT,
  ad_source_id UUID REFERENCES public.ad_sources(id),
  tax_id TEXT,
  passport_series TEXT,
  passport_number TEXT,
  issued_by TEXT,
  issued_at DATE,
  division_code TEXT,
  birth_place TEXT,
  comment TEXT,
  manager_id UUID REFERENCES public.profiles(id),
  deleted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.counterparties ENABLE ROW LEVEL SECURITY;
CREATE POLICY "cp_select" ON public.counterparties FOR SELECT TO authenticated USING (true);
CREATE POLICY "cp_insert" ON public.counterparties FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "cp_update" ON public.counterparties FOR UPDATE TO authenticated USING (true);
CREATE INDEX idx_cp_phone ON public.counterparties(phone_primary);
CREATE INDEX idx_cp_name ON public.counterparties(display_name);

-- 12. Counterparty Contacts
CREATE TABLE public.counterparty_contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  counterparty_id UUID NOT NULL REFERENCES public.counterparties(id) ON DELETE CASCADE,
  contact_type contact_type_enum NOT NULL,
  value TEXT NOT NULL,
  label TEXT,
  is_primary BOOLEAN DEFAULT false,
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.counterparty_contacts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "cc_select" ON public.counterparty_contacts FOR SELECT TO authenticated USING (true);

-- 13. Counterparty Addresses
CREATE TABLE public.counterparty_addresses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  counterparty_id UUID NOT NULL REFERENCES public.counterparties(id) ON DELETE CASCADE,
  address_type address_type_enum DEFAULT 'home',
  city TEXT,
  street TEXT,
  house TEXT,
  building TEXT,
  entrance TEXT,
  floor TEXT,
  apartment TEXT,
  address_line TEXT,
  is_primary BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.counterparty_addresses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ca_select" ON public.counterparty_addresses FOR SELECT TO authenticated USING (true);

-- 14. Reconciliation Acts
CREATE TABLE public.reconciliation_acts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  counterparty_id UUID NOT NULL REFERENCES public.counterparties(id) ON DELETE CASCADE,
  period_from DATE,
  period_to DATE,
  status TEXT DEFAULT 'draft',
  amount_in NUMERIC DEFAULT 0,
  amount_out NUMERIC DEFAULT 0,
  balance NUMERIC DEFAULT 0,
  file_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.reconciliation_acts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ra_select" ON public.reconciliation_acts FOR SELECT TO authenticated USING (true);

-- 15. Order Types
CREATE TABLE public.order_types (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  code TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  sort_order INT DEFAULT 0,
  UNIQUE(organization_id, code)
);
ALTER TABLE public.order_types ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ot_select" ON public.order_types FOR SELECT TO authenticated USING (true);

-- 16. Order Status Groups
CREATE TABLE public.order_status_groups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  color TEXT,
  sort_order INT DEFAULT 0,
  UNIQUE(organization_id, code)
);
ALTER TABLE public.order_status_groups ENABLE ROW LEVEL SECURITY;
CREATE POLICY "osg_select" ON public.order_status_groups FOR SELECT TO authenticated USING (true);

-- 17. Order Statuses
CREATE TABLE public.order_statuses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  group_id UUID REFERENCES public.order_status_groups(id) ON DELETE SET NULL,
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  color TEXT,
  is_terminal BOOLEAN DEFAULT false,
  is_paid_required BOOLEAN DEFAULT false,
  sort_order INT DEFAULT 0,
  UNIQUE(organization_id, code)
);
ALTER TABLE public.order_statuses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "os_select" ON public.order_statuses FOR SELECT TO authenticated USING (true);

-- 18. Device Types
CREATE TABLE public.device_types (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  parent_id UUID REFERENCES public.device_types(id),
  is_active BOOLEAN DEFAULT true
);
ALTER TABLE public.device_types ENABLE ROW LEVEL SECURITY;
CREATE POLICY "dt_select" ON public.device_types FOR SELECT TO authenticated USING (true);

-- 19. Device Brands
CREATE TABLE public.device_brands (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  device_type_id UUID REFERENCES public.device_types(id),
  is_active BOOLEAN DEFAULT true
);
ALTER TABLE public.device_brands ENABLE ROW LEVEL SECURITY;
CREATE POLICY "db_select" ON public.device_brands FOR SELECT TO authenticated USING (true);

-- 20. Devices
CREATE TABLE public.devices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  counterparty_id UUID REFERENCES public.counterparties(id),
  device_type_id UUID REFERENCES public.device_types(id),
  device_brand_id UUID REFERENCES public.device_brands(id),
  model TEXT,
  serial_number TEXT,
  inventory_note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.devices ENABLE ROW LEVEL SECURITY;
CREATE POLICY "dev_select" ON public.devices FOR SELECT TO authenticated USING (true);

-- 21. Failure Catalog
CREATE TABLE public.failure_catalog (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  device_type_id UUID REFERENCES public.device_types(id),
  name TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  sort_order INT DEFAULT 0
);
ALTER TABLE public.failure_catalog ENABLE ROW LEVEL SECURITY;
CREATE POLICY "fc_select" ON public.failure_catalog FOR SELECT TO authenticated USING (true);

-- 22. Service Orders
CREATE TABLE public.service_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  location_id UUID NOT NULL REFERENCES public.locations(id),
  number TEXT NOT NULL,
  counterparty_id UUID REFERENCES public.counterparties(id),
  order_type_id UUID REFERENCES public.order_types(id),
  current_status order_status_enum DEFAULT 'new',
  manager_id UUID REFERENCES public.profiles(id),
  master_id UUID REFERENCES public.profiles(id),
  device_id UUID REFERENCES public.devices(id),
  device_type_text TEXT,
  device_brand_text TEXT,
  device_model_text TEXT,
  serial_number_text TEXT,
  city_snapshot TEXT,
  street_snapshot TEXT,
  house_snapshot TEXT,
  entrance_snapshot TEXT,
  floor_snapshot TEXT,
  apartment_snapshot TEXT,
  client_name_snapshot TEXT,
  phone_snapshot TEXT,
  ad_source_id UUID REFERENCES public.ad_sources(id),
  received_at TIMESTAMPTZ DEFAULT now(),
  deadline_at TIMESTAMPTZ,
  estimated_price NUMERIC DEFAULT 0,
  service_price NUMERIC DEFAULT 0,
  discount_type TEXT DEFAULT 'none',
  discount_value NUMERIC DEFAULT 0,
  total_amount NUMERIC DEFAULT 0,
  paid_amount NUMERIC DEFAULT 0,
  payment_state TEXT DEFAULT 'unpaid',
  call_summary TEXT,
  verdict TEXT,
  appearance TEXT,
  equipment TEXT,
  failure_description TEXT,
  is_closed BOOLEAN DEFAULT false,
  deleted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(organization_id, number)
);
ALTER TABLE public.service_orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "so_select" ON public.service_orders FOR SELECT TO authenticated USING (true);
CREATE POLICY "so_insert" ON public.service_orders FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "so_update" ON public.service_orders FOR UPDATE TO authenticated USING (true);
CREATE INDEX idx_so_location ON public.service_orders(location_id, current_status, deadline_at);
CREATE INDEX idx_so_number ON public.service_orders(number);

-- 23. Service Order Failures
CREATE TABLE public.service_order_failures (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_order_id UUID NOT NULL REFERENCES public.service_orders(id) ON DELETE CASCADE,
  failure_catalog_id UUID REFERENCES public.failure_catalog(id),
  custom_failure_text TEXT,
  position_no INT DEFAULT 0
);
ALTER TABLE public.service_order_failures ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sof_select" ON public.service_order_failures FOR SELECT TO authenticated USING (true);

-- 24. Service Order Photos
CREATE TABLE public.service_order_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_order_id UUID NOT NULL REFERENCES public.service_orders(id) ON DELETE CASCADE,
  file_url TEXT NOT NULL,
  thumbnail_url TEXT,
  mime_type TEXT,
  file_size INT,
  uploaded_by UUID REFERENCES public.profiles(id),
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.service_order_photos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sop_select" ON public.service_order_photos FOR SELECT TO authenticated USING (true);

-- 25. Order Status History
CREATE TABLE public.order_status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_order_id UUID NOT NULL REFERENCES public.service_orders(id) ON DELETE CASCADE,
  from_status order_status_enum,
  to_status order_status_enum NOT NULL,
  changed_by UUID REFERENCES public.profiles(id),
  changed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  comment TEXT,
  duration_sec_from_previous INT
);
ALTER TABLE public.order_status_history ENABLE ROW LEVEL SECURITY;
CREATE POLICY "osh_select" ON public.order_status_history FOR SELECT TO authenticated USING (true);
CREATE INDEX idx_osh_order ON public.order_status_history(service_order_id, changed_at DESC);

-- 26. Order Events
CREATE TABLE public.order_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_order_id UUID NOT NULL REFERENCES public.service_orders(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL,
  author_id UUID REFERENCES public.profiles(id),
  description TEXT,
  payload_json JSONB DEFAULT '{}'::jsonb,
  visible_for_client BOOLEAN DEFAULT false,
  happened_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.order_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "oe_select" ON public.order_events FOR SELECT TO authenticated USING (true);

-- 27. Product Categories
CREATE TABLE public.product_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  parent_id UUID REFERENCES public.product_categories(id),
  name TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  sort_order INT DEFAULT 0
);
ALTER TABLE public.product_categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "pc_select" ON public.product_categories FOR SELECT TO authenticated USING (true);

-- 28. Products
CREATE TABLE public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  category_id UUID REFERENCES public.product_categories(id),
  type TEXT DEFAULT 'product',
  sku TEXT,
  name TEXT NOT NULL,
  description TEXT,
  purchase_price NUMERIC DEFAULT 0,
  sale_price NUMERIC DEFAULT 0,
  barcode TEXT,
  unit TEXT DEFAULT 'шт',
  is_active BOOLEAN DEFAULT true,
  is_service BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "pr_select" ON public.products FOR SELECT TO authenticated USING (true);

-- 29. Warehouses
CREATE TABLE public.warehouses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  location_id UUID REFERENCES public.locations(id),
  name TEXT NOT NULL,
  type TEXT DEFAULT 'main',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.warehouses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "wh_select" ON public.warehouses FOR SELECT TO authenticated USING (true);

-- 30. Stock Balances
CREATE TABLE public.stock_balances (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  warehouse_id UUID NOT NULL REFERENCES public.warehouses(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  quantity NUMERIC DEFAULT 0,
  reserved_quantity NUMERIC DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(warehouse_id, product_id)
);
ALTER TABLE public.stock_balances ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sb_select" ON public.stock_balances FOR SELECT TO authenticated USING (true);

-- 31. Inventory Movements
CREATE TABLE public.inventory_movements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  warehouse_id UUID NOT NULL REFERENCES public.warehouses(id),
  product_id UUID NOT NULL REFERENCES public.products(id),
  quantity NUMERIC NOT NULL,
  direction TEXT NOT NULL,
  reason TEXT,
  entity_type TEXT,
  entity_id UUID,
  user_id UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.inventory_movements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "im_select" ON public.inventory_movements FOR SELECT TO authenticated USING (true);

-- 32. Order Line Items
CREATE TABLE public.order_line_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_order_id UUID NOT NULL REFERENCES public.service_orders(id) ON DELETE CASCADE,
  line_item_type line_item_type_enum DEFAULT 'work',
  product_id UUID REFERENCES public.products(id),
  master_id UUID REFERENCES public.profiles(id),
  name_snapshot TEXT NOT NULL,
  sku_snapshot TEXT,
  quantity NUMERIC DEFAULT 1,
  unit TEXT DEFAULT 'шт',
  warranty_days INT DEFAULT 0,
  purchase_price NUMERIC DEFAULT 0,
  sale_price NUMERIC DEFAULT 0,
  discount_percent NUMERIC DEFAULT 0,
  discount_amount NUMERIC DEFAULT 0,
  total_amount NUMERIC DEFAULT 0,
  cost_amount NUMERIC DEFAULT 0,
  payroll_percent NUMERIC DEFAULT 0,
  payroll_amount NUMERIC DEFAULT 0,
  is_system_generated BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.order_line_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "oli_select" ON public.order_line_items FOR SELECT TO authenticated USING (true);

-- 33. Sales Receipts
CREATE TABLE public.sales_receipts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  location_id UUID NOT NULL REFERENCES public.locations(id),
  number TEXT NOT NULL,
  counterparty_id UUID REFERENCES public.counterparties(id),
  total_amount NUMERIC DEFAULT 0,
  payment_method TEXT DEFAULT 'cash',
  cashier_id UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(organization_id, number)
);
ALTER TABLE public.sales_receipts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sr_select" ON public.sales_receipts FOR SELECT TO authenticated USING (true);

-- 34. Sales Receipt Items
CREATE TABLE public.sales_receipt_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  receipt_id UUID NOT NULL REFERENCES public.sales_receipts(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id),
  name_snapshot TEXT NOT NULL,
  quantity NUMERIC DEFAULT 1,
  price NUMERIC DEFAULT 0,
  discount NUMERIC DEFAULT 0,
  total NUMERIC DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.sales_receipt_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sri_select" ON public.sales_receipt_items FOR SELECT TO authenticated USING (true);

-- 35. Payment Methods
CREATE TABLE public.payment_methods (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  UNIQUE(organization_id, code)
);
ALTER TABLE public.payment_methods ENABLE ROW LEVEL SECURITY;
CREATE POLICY "pm_select" ON public.payment_methods FOR SELECT TO authenticated USING (true);

-- 36. Tasks
CREATE TABLE public.tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  status task_status_enum DEFAULT 'new',
  assignee_id UUID REFERENCES public.profiles(id),
  deadline TIMESTAMPTZ,
  created_by UUID REFERENCES public.profiles(id),
  completed_at TIMESTAMPTZ,
  deleted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "tasks_select" ON public.tasks FOR SELECT TO authenticated USING (true);
CREATE POLICY "tasks_insert" ON public.tasks FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "tasks_update" ON public.tasks FOR UPDATE TO authenticated USING (true);

-- 37. Task Watchers
CREATE TABLE public.task_watchers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id UUID NOT NULL REFERENCES public.tasks(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  UNIQUE(task_id, user_id)
);
ALTER TABLE public.task_watchers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "tw_select" ON public.task_watchers FOR SELECT TO authenticated USING (true);

-- 38. Task Comments
CREATE TABLE public.task_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id UUID NOT NULL REFERENCES public.tasks(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.profiles(id),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.task_comments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "tc_select" ON public.task_comments FOR SELECT TO authenticated USING (true);

-- 39. Announcements
CREATE TABLE public.announcements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  quantity NUMERIC DEFAULT 0,
  unit TEXT DEFAULT 'шт',
  price NUMERIC DEFAULT 0,
  currency TEXT DEFAULT '₽',
  company TEXT,
  notes TEXT,
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ann_select" ON public.announcements FOR SELECT TO authenticated USING (true);

-- 40. Cashboxes
CREATE TABLE public.cashboxes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  location_id UUID NOT NULL REFERENCES public.locations(id),
  name TEXT NOT NULL,
  code TEXT,
  cash_amount NUMERIC DEFAULT 0,
  account_amount NUMERIC DEFAULT 0,
  total NUMERIC DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.cashboxes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "cb_select" ON public.cashboxes FOR SELECT TO authenticated USING (true);

-- 41. Transaction Articles
CREATE TABLE public.transaction_articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.transaction_articles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ta_select" ON public.transaction_articles FOR SELECT TO authenticated USING (true);

-- 42. Cash Transactions
CREATE TABLE public.cash_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  location_id UUID REFERENCES public.locations(id),
  cashbox_id UUID NOT NULL REFERENCES public.cashboxes(id),
  article_id UUID REFERENCES public.transaction_articles(id),
  related_cashbox_id UUID REFERENCES public.cashboxes(id),
  entity_type TEXT,
  entity_id UUID,
  direction transaction_direction NOT NULL,
  payment_method TEXT DEFAULT 'cash',
  amount NUMERIC NOT NULL,
  balance_after NUMERIC,
  responsible_user_id UUID REFERENCES public.profiles(id),
  recipient_counterparty_id UUID REFERENCES public.counterparties(id),
  document_number TEXT,
  comment TEXT,
  posted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.cash_transactions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ct_select" ON public.cash_transactions FOR SELECT TO authenticated USING (true);
CREATE POLICY "ct_insert" ON public.cash_transactions FOR INSERT TO authenticated WITH CHECK (true);
CREATE INDEX idx_ct_cashbox ON public.cash_transactions(cashbox_id, posted_at DESC);

-- 43. KKM Devices
CREATE TABLE public.kkm_devices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  location_id UUID REFERENCES public.locations(id),
  name TEXT NOT NULL,
  registration_number TEXT,
  serial_number TEXT,
  provider TEXT,
  integration_status TEXT DEFAULT 'not_configured',
  settings_json JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.kkm_devices ENABLE ROW LEVEL SECURITY;
CREATE POLICY "kkm_select" ON public.kkm_devices FOR SELECT TO authenticated USING (true);

-- 44. KKM Licenses
CREATE TABLE public.kkm_licenses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  kkm_device_id UUID NOT NULL REFERENCES public.kkm_devices(id) ON DELETE CASCADE,
  license_key TEXT,
  status TEXT DEFAULT 'active',
  issued_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ,
  comment TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.kkm_licenses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "kl_select" ON public.kkm_licenses FOR SELECT TO authenticated USING (true);

-- 45. Payroll Periods
CREATE TABLE public.payroll_periods (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  location_id UUID REFERENCES public.locations(id),
  year INT NOT NULL,
  month INT NOT NULL,
  period_from DATE,
  period_to DATE,
  status TEXT DEFAULT 'open',
  closed_at TIMESTAMPTZ,
  closed_by UUID REFERENCES public.profiles(id),
  UNIQUE(organization_id, location_id, year, month)
);
ALTER TABLE public.payroll_periods ENABLE ROW LEVEL SECURITY;
CREATE POLICY "pp_select" ON public.payroll_periods FOR SELECT TO authenticated USING (true);

-- 46. Payroll Entries
CREATE TABLE public.payroll_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  location_id UUID REFERENCES public.locations(id),
  period_id UUID REFERENCES public.payroll_periods(id),
  user_id UUID NOT NULL REFERENCES public.profiles(id),
  entry_type payroll_entry_type_enum NOT NULL,
  source_type TEXT,
  source_id UUID,
  amount NUMERIC NOT NULL DEFAULT 0,
  comment TEXT,
  is_auto_generated BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.payroll_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "pe_select" ON public.payroll_entries FOR SELECT TO authenticated USING (true);

-- 47. Call Logs
CREATE TABLE public.call_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  location_id UUID REFERENCES public.locations(id),
  counterparty_id UUID REFERENCES public.counterparties(id),
  service_order_id UUID REFERENCES public.service_orders(id),
  direction call_direction NOT NULL,
  phone_number TEXT NOT NULL,
  extension TEXT,
  started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  ended_at TIMESTAMPTZ,
  duration_sec INT DEFAULT 0,
  result TEXT,
  recording_url TEXT,
  operator_user_id UUID REFERENCES public.profiles(id),
  external_call_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.call_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "cl_select" ON public.call_logs FOR SELECT TO authenticated USING (true);
CREATE INDEX idx_cl_phone ON public.call_logs(phone_number, started_at DESC);

-- 48. Report Presets
CREATE TABLE public.report_presets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.profiles(id),
  report_code TEXT NOT NULL,
  name TEXT NOT NULL,
  filters_json JSONB DEFAULT '{}'::jsonb,
  is_default BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.report_presets ENABLE ROW LEVEL SECURITY;
CREATE POLICY "rp_select" ON public.report_presets FOR SELECT TO authenticated USING (true);

-- Helper: updated_at trigger
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER trg_organizations BEFORE UPDATE ON public.organizations FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER trg_locations BEFORE UPDATE ON public.locations FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER trg_profiles BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER trg_counterparties BEFORE UPDATE ON public.counterparties FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER trg_service_orders BEFORE UPDATE ON public.service_orders FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER trg_products BEFORE UPDATE ON public.products FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER trg_cashboxes BEFORE UPDATE ON public.cashboxes FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER trg_tasks BEFORE UPDATE ON public.tasks FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER trg_announcements BEFORE UPDATE ON public.announcements FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- RBAC helper
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;
