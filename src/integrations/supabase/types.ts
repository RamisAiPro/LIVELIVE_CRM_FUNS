export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      ad_sources: {
        Row: {
          channel_type: string | null
          created_at: string
          id: string
          is_active: boolean | null
          name: string
          organization_id: string
          sort_order: number | null
        }
        Insert: {
          channel_type?: string | null
          created_at?: string
          id?: string
          is_active?: boolean | null
          name: string
          organization_id: string
          sort_order?: number | null
        }
        Update: {
          channel_type?: string | null
          created_at?: string
          id?: string
          is_active?: boolean | null
          name?: string
          organization_id?: string
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ad_sources_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      announcements: {
        Row: {
          company: string | null
          created_at: string
          currency: string | null
          id: string
          is_published: boolean | null
          name: string
          notes: string | null
          organization_id: string
          price: number | null
          quantity: number | null
          unit: string | null
          updated_at: string
        }
        Insert: {
          company?: string | null
          created_at?: string
          currency?: string | null
          id?: string
          is_published?: boolean | null
          name: string
          notes?: string | null
          organization_id: string
          price?: number | null
          quantity?: number | null
          unit?: string | null
          updated_at?: string
        }
        Update: {
          company?: string | null
          created_at?: string
          currency?: string | null
          id?: string
          is_published?: boolean | null
          name?: string
          notes?: string | null
          organization_id?: string
          price?: number | null
          quantity?: number | null
          unit?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "announcements_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_events: {
        Row: {
          action: string
          created_at: string
          entity_id: string | null
          entity_type: string
          id: string
          ip_address: string | null
          organization_id: string | null
          payload_json: Json | null
          user_id: string | null
        }
        Insert: {
          action: string
          created_at?: string
          entity_id?: string | null
          entity_type: string
          id?: string
          ip_address?: string | null
          organization_id?: string | null
          payload_json?: Json | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          entity_id?: string | null
          entity_type?: string
          id?: string
          ip_address?: string | null
          organization_id?: string | null
          payload_json?: Json | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_events_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "audit_events_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      call_logs: {
        Row: {
          counterparty_id: string | null
          created_at: string
          direction: Database["public"]["Enums"]["call_direction"]
          duration_sec: number | null
          ended_at: string | null
          extension: string | null
          external_call_id: string | null
          id: string
          location_id: string | null
          operator_user_id: string | null
          organization_id: string
          phone_number: string
          recording_url: string | null
          result: string | null
          service_order_id: string | null
          started_at: string
        }
        Insert: {
          counterparty_id?: string | null
          created_at?: string
          direction: Database["public"]["Enums"]["call_direction"]
          duration_sec?: number | null
          ended_at?: string | null
          extension?: string | null
          external_call_id?: string | null
          id?: string
          location_id?: string | null
          operator_user_id?: string | null
          organization_id: string
          phone_number: string
          recording_url?: string | null
          result?: string | null
          service_order_id?: string | null
          started_at?: string
        }
        Update: {
          counterparty_id?: string | null
          created_at?: string
          direction?: Database["public"]["Enums"]["call_direction"]
          duration_sec?: number | null
          ended_at?: string | null
          extension?: string | null
          external_call_id?: string | null
          id?: string
          location_id?: string | null
          operator_user_id?: string | null
          organization_id?: string
          phone_number?: string
          recording_url?: string | null
          result?: string | null
          service_order_id?: string | null
          started_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "call_logs_counterparty_id_fkey"
            columns: ["counterparty_id"]
            isOneToOne: false
            referencedRelation: "counterparties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_logs_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_logs_operator_user_id_fkey"
            columns: ["operator_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_logs_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_logs_service_order_id_fkey"
            columns: ["service_order_id"]
            isOneToOne: false
            referencedRelation: "service_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      cash_transactions: {
        Row: {
          amount: number
          article_id: string | null
          balance_after: number | null
          cashbox_id: string
          comment: string | null
          created_at: string
          direction: Database["public"]["Enums"]["transaction_direction"]
          document_number: string | null
          entity_id: string | null
          entity_type: string | null
          id: string
          location_id: string | null
          organization_id: string
          payment_method: string | null
          posted_at: string
          recipient_counterparty_id: string | null
          related_cashbox_id: string | null
          responsible_user_id: string | null
        }
        Insert: {
          amount: number
          article_id?: string | null
          balance_after?: number | null
          cashbox_id: string
          comment?: string | null
          created_at?: string
          direction: Database["public"]["Enums"]["transaction_direction"]
          document_number?: string | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          location_id?: string | null
          organization_id: string
          payment_method?: string | null
          posted_at?: string
          recipient_counterparty_id?: string | null
          related_cashbox_id?: string | null
          responsible_user_id?: string | null
        }
        Update: {
          amount?: number
          article_id?: string | null
          balance_after?: number | null
          cashbox_id?: string
          comment?: string | null
          created_at?: string
          direction?: Database["public"]["Enums"]["transaction_direction"]
          document_number?: string | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          location_id?: string | null
          organization_id?: string
          payment_method?: string | null
          posted_at?: string
          recipient_counterparty_id?: string | null
          related_cashbox_id?: string | null
          responsible_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cash_transactions_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "transaction_articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cash_transactions_cashbox_id_fkey"
            columns: ["cashbox_id"]
            isOneToOne: false
            referencedRelation: "cashboxes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cash_transactions_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cash_transactions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cash_transactions_recipient_counterparty_id_fkey"
            columns: ["recipient_counterparty_id"]
            isOneToOne: false
            referencedRelation: "counterparties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cash_transactions_related_cashbox_id_fkey"
            columns: ["related_cashbox_id"]
            isOneToOne: false
            referencedRelation: "cashboxes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cash_transactions_responsible_user_id_fkey"
            columns: ["responsible_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      cashboxes: {
        Row: {
          account_amount: number | null
          cash_amount: number | null
          code: string | null
          created_at: string
          id: string
          is_active: boolean | null
          location_id: string
          name: string
          organization_id: string
          total: number | null
          updated_at: string
        }
        Insert: {
          account_amount?: number | null
          cash_amount?: number | null
          code?: string | null
          created_at?: string
          id?: string
          is_active?: boolean | null
          location_id: string
          name: string
          organization_id: string
          total?: number | null
          updated_at?: string
        }
        Update: {
          account_amount?: number | null
          cash_amount?: number | null
          code?: string | null
          created_at?: string
          id?: string
          is_active?: boolean | null
          location_id?: string
          name?: string
          organization_id?: string
          total?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cashboxes_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cashboxes_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      counterparties: {
        Row: {
          ad_source_id: string | null
          age_group: string | null
          birth_date: string | null
          birth_place: string | null
          comment: string | null
          created_at: string
          deleted_at: string | null
          display_name: string | null
          division_code: string | null
          email_primary: string | null
          full_name: string
          id: string
          issued_at: string | null
          issued_by: string | null
          manager_id: string | null
          organization_id: string
          passport_number: string | null
          passport_series: string | null
          phone_primary: string | null
          short_name: string | null
          tax_id: string | null
          type: Database["public"]["Enums"]["counterparty_type_enum"]
          updated_at: string
        }
        Insert: {
          ad_source_id?: string | null
          age_group?: string | null
          birth_date?: string | null
          birth_place?: string | null
          comment?: string | null
          created_at?: string
          deleted_at?: string | null
          display_name?: string | null
          division_code?: string | null
          email_primary?: string | null
          full_name: string
          id?: string
          issued_at?: string | null
          issued_by?: string | null
          manager_id?: string | null
          organization_id: string
          passport_number?: string | null
          passport_series?: string | null
          phone_primary?: string | null
          short_name?: string | null
          tax_id?: string | null
          type?: Database["public"]["Enums"]["counterparty_type_enum"]
          updated_at?: string
        }
        Update: {
          ad_source_id?: string | null
          age_group?: string | null
          birth_date?: string | null
          birth_place?: string | null
          comment?: string | null
          created_at?: string
          deleted_at?: string | null
          display_name?: string | null
          division_code?: string | null
          email_primary?: string | null
          full_name?: string
          id?: string
          issued_at?: string | null
          issued_by?: string | null
          manager_id?: string | null
          organization_id?: string
          passport_number?: string | null
          passport_series?: string | null
          phone_primary?: string | null
          short_name?: string | null
          tax_id?: string | null
          type?: Database["public"]["Enums"]["counterparty_type_enum"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "counterparties_ad_source_id_fkey"
            columns: ["ad_source_id"]
            isOneToOne: false
            referencedRelation: "ad_sources"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "counterparties_manager_id_fkey"
            columns: ["manager_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "counterparties_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      counterparty_addresses: {
        Row: {
          address_line: string | null
          address_type: Database["public"]["Enums"]["address_type_enum"] | null
          apartment: string | null
          building: string | null
          city: string | null
          counterparty_id: string
          created_at: string
          entrance: string | null
          floor: string | null
          house: string | null
          id: string
          is_primary: boolean | null
          street: string | null
        }
        Insert: {
          address_line?: string | null
          address_type?: Database["public"]["Enums"]["address_type_enum"] | null
          apartment?: string | null
          building?: string | null
          city?: string | null
          counterparty_id: string
          created_at?: string
          entrance?: string | null
          floor?: string | null
          house?: string | null
          id?: string
          is_primary?: boolean | null
          street?: string | null
        }
        Update: {
          address_line?: string | null
          address_type?: Database["public"]["Enums"]["address_type_enum"] | null
          apartment?: string | null
          building?: string | null
          city?: string | null
          counterparty_id?: string
          created_at?: string
          entrance?: string | null
          floor?: string | null
          house?: string | null
          id?: string
          is_primary?: boolean | null
          street?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "counterparty_addresses_counterparty_id_fkey"
            columns: ["counterparty_id"]
            isOneToOne: false
            referencedRelation: "counterparties"
            referencedColumns: ["id"]
          },
        ]
      }
      counterparty_contacts: {
        Row: {
          contact_type: Database["public"]["Enums"]["contact_type_enum"]
          counterparty_id: string
          created_at: string
          id: string
          is_primary: boolean | null
          is_verified: boolean | null
          label: string | null
          value: string
        }
        Insert: {
          contact_type: Database["public"]["Enums"]["contact_type_enum"]
          counterparty_id: string
          created_at?: string
          id?: string
          is_primary?: boolean | null
          is_verified?: boolean | null
          label?: string | null
          value: string
        }
        Update: {
          contact_type?: Database["public"]["Enums"]["contact_type_enum"]
          counterparty_id?: string
          created_at?: string
          id?: string
          is_primary?: boolean | null
          is_verified?: boolean | null
          label?: string | null
          value?: string
        }
        Relationships: [
          {
            foreignKeyName: "counterparty_contacts_counterparty_id_fkey"
            columns: ["counterparty_id"]
            isOneToOne: false
            referencedRelation: "counterparties"
            referencedColumns: ["id"]
          },
        ]
      }
      device_brands: {
        Row: {
          device_type_id: string | null
          id: string
          is_active: boolean | null
          name: string
          organization_id: string
        }
        Insert: {
          device_type_id?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          organization_id: string
        }
        Update: {
          device_type_id?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          organization_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "device_brands_device_type_id_fkey"
            columns: ["device_type_id"]
            isOneToOne: false
            referencedRelation: "device_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "device_brands_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      device_types: {
        Row: {
          id: string
          is_active: boolean | null
          name: string
          organization_id: string
          parent_id: string | null
        }
        Insert: {
          id?: string
          is_active?: boolean | null
          name: string
          organization_id: string
          parent_id?: string | null
        }
        Update: {
          id?: string
          is_active?: boolean | null
          name?: string
          organization_id?: string
          parent_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "device_types_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "device_types_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "device_types"
            referencedColumns: ["id"]
          },
        ]
      }
      devices: {
        Row: {
          counterparty_id: string | null
          created_at: string
          device_brand_id: string | null
          device_type_id: string | null
          id: string
          inventory_note: string | null
          model: string | null
          organization_id: string
          serial_number: string | null
        }
        Insert: {
          counterparty_id?: string | null
          created_at?: string
          device_brand_id?: string | null
          device_type_id?: string | null
          id?: string
          inventory_note?: string | null
          model?: string | null
          organization_id: string
          serial_number?: string | null
        }
        Update: {
          counterparty_id?: string | null
          created_at?: string
          device_brand_id?: string | null
          device_type_id?: string | null
          id?: string
          inventory_note?: string | null
          model?: string | null
          organization_id?: string
          serial_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "devices_counterparty_id_fkey"
            columns: ["counterparty_id"]
            isOneToOne: false
            referencedRelation: "counterparties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "devices_device_brand_id_fkey"
            columns: ["device_brand_id"]
            isOneToOne: false
            referencedRelation: "device_brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "devices_device_type_id_fkey"
            columns: ["device_type_id"]
            isOneToOne: false
            referencedRelation: "device_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "devices_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      failure_catalog: {
        Row: {
          device_type_id: string | null
          id: string
          is_active: boolean | null
          name: string
          organization_id: string
          sort_order: number | null
        }
        Insert: {
          device_type_id?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          organization_id: string
          sort_order?: number | null
        }
        Update: {
          device_type_id?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          organization_id?: string
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "failure_catalog_device_type_id_fkey"
            columns: ["device_type_id"]
            isOneToOne: false
            referencedRelation: "device_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "failure_catalog_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_movements: {
        Row: {
          created_at: string
          direction: string
          entity_id: string | null
          entity_type: string | null
          id: string
          organization_id: string
          product_id: string
          quantity: number
          reason: string | null
          user_id: string | null
          warehouse_id: string
        }
        Insert: {
          created_at?: string
          direction: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          organization_id: string
          product_id: string
          quantity: number
          reason?: string | null
          user_id?: string | null
          warehouse_id: string
        }
        Update: {
          created_at?: string
          direction?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          organization_id?: string
          product_id?: string
          quantity?: number
          reason?: string | null
          user_id?: string | null
          warehouse_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_movements_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_movements_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_movements_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_movements_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      kkm_devices: {
        Row: {
          created_at: string
          id: string
          integration_status: string | null
          location_id: string | null
          name: string
          organization_id: string
          provider: string | null
          registration_number: string | null
          serial_number: string | null
          settings_json: Json | null
        }
        Insert: {
          created_at?: string
          id?: string
          integration_status?: string | null
          location_id?: string | null
          name: string
          organization_id: string
          provider?: string | null
          registration_number?: string | null
          serial_number?: string | null
          settings_json?: Json | null
        }
        Update: {
          created_at?: string
          id?: string
          integration_status?: string | null
          location_id?: string | null
          name?: string
          organization_id?: string
          provider?: string | null
          registration_number?: string | null
          serial_number?: string | null
          settings_json?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "kkm_devices_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kkm_devices_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      kkm_licenses: {
        Row: {
          comment: string | null
          created_at: string
          expires_at: string | null
          id: string
          issued_at: string | null
          kkm_device_id: string
          license_key: string | null
          organization_id: string
          status: string | null
        }
        Insert: {
          comment?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          issued_at?: string | null
          kkm_device_id: string
          license_key?: string | null
          organization_id: string
          status?: string | null
        }
        Update: {
          comment?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          issued_at?: string | null
          kkm_device_id?: string
          license_key?: string | null
          organization_id?: string
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "kkm_licenses_kkm_device_id_fkey"
            columns: ["kkm_device_id"]
            isOneToOne: false
            referencedRelation: "kkm_devices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kkm_licenses_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      locations: {
        Row: {
          address: string | null
          city: string | null
          created_at: string
          id: string
          is_active: boolean | null
          name: string
          organization_id: string
          phone: string | null
          updated_at: string
        }
        Insert: {
          address?: string | null
          city?: string | null
          created_at?: string
          id?: string
          is_active?: boolean | null
          name: string
          organization_id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          city?: string | null
          created_at?: string
          id?: string
          is_active?: boolean | null
          name?: string
          organization_id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "locations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          entity_id: string | null
          entity_type: string | null
          id: string
          is_read: boolean | null
          title: string
          type: string | null
          user_id: string
        }
        Insert: {
          body?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          is_read?: boolean | null
          title: string
          type?: string | null
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          is_read?: boolean | null
          title?: string
          type?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      order_events: {
        Row: {
          author_id: string | null
          description: string | null
          event_type: string
          happened_at: string
          id: string
          payload_json: Json | null
          service_order_id: string
          visible_for_client: boolean | null
        }
        Insert: {
          author_id?: string | null
          description?: string | null
          event_type: string
          happened_at?: string
          id?: string
          payload_json?: Json | null
          service_order_id: string
          visible_for_client?: boolean | null
        }
        Update: {
          author_id?: string | null
          description?: string | null
          event_type?: string
          happened_at?: string
          id?: string
          payload_json?: Json | null
          service_order_id?: string
          visible_for_client?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "order_events_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_events_service_order_id_fkey"
            columns: ["service_order_id"]
            isOneToOne: false
            referencedRelation: "service_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      order_line_items: {
        Row: {
          cost_amount: number | null
          created_at: string
          discount_amount: number | null
          discount_percent: number | null
          id: string
          is_system_generated: boolean | null
          line_item_type:
            | Database["public"]["Enums"]["line_item_type_enum"]
            | null
          master_id: string | null
          name_snapshot: string
          payroll_amount: number | null
          payroll_percent: number | null
          product_id: string | null
          purchase_price: number | null
          quantity: number | null
          sale_price: number | null
          service_order_id: string
          sku_snapshot: string | null
          total_amount: number | null
          unit: string | null
          warranty_days: number | null
        }
        Insert: {
          cost_amount?: number | null
          created_at?: string
          discount_amount?: number | null
          discount_percent?: number | null
          id?: string
          is_system_generated?: boolean | null
          line_item_type?:
            | Database["public"]["Enums"]["line_item_type_enum"]
            | null
          master_id?: string | null
          name_snapshot: string
          payroll_amount?: number | null
          payroll_percent?: number | null
          product_id?: string | null
          purchase_price?: number | null
          quantity?: number | null
          sale_price?: number | null
          service_order_id: string
          sku_snapshot?: string | null
          total_amount?: number | null
          unit?: string | null
          warranty_days?: number | null
        }
        Update: {
          cost_amount?: number | null
          created_at?: string
          discount_amount?: number | null
          discount_percent?: number | null
          id?: string
          is_system_generated?: boolean | null
          line_item_type?:
            | Database["public"]["Enums"]["line_item_type_enum"]
            | null
          master_id?: string | null
          name_snapshot?: string
          payroll_amount?: number | null
          payroll_percent?: number | null
          product_id?: string | null
          purchase_price?: number | null
          quantity?: number | null
          sale_price?: number | null
          service_order_id?: string
          sku_snapshot?: string | null
          total_amount?: number | null
          unit?: string | null
          warranty_days?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "order_line_items_master_id_fkey"
            columns: ["master_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_line_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_line_items_service_order_id_fkey"
            columns: ["service_order_id"]
            isOneToOne: false
            referencedRelation: "service_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      order_status_groups: {
        Row: {
          code: string
          color: string | null
          id: string
          name: string
          organization_id: string
          sort_order: number | null
        }
        Insert: {
          code: string
          color?: string | null
          id?: string
          name: string
          organization_id: string
          sort_order?: number | null
        }
        Update: {
          code?: string
          color?: string | null
          id?: string
          name?: string
          organization_id?: string
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "order_status_groups_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      order_status_history: {
        Row: {
          changed_at: string
          changed_by: string | null
          comment: string | null
          duration_sec_from_previous: number | null
          from_status: Database["public"]["Enums"]["order_status_enum"] | null
          id: string
          service_order_id: string
          to_status: Database["public"]["Enums"]["order_status_enum"]
        }
        Insert: {
          changed_at?: string
          changed_by?: string | null
          comment?: string | null
          duration_sec_from_previous?: number | null
          from_status?: Database["public"]["Enums"]["order_status_enum"] | null
          id?: string
          service_order_id: string
          to_status: Database["public"]["Enums"]["order_status_enum"]
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          comment?: string | null
          duration_sec_from_previous?: number | null
          from_status?: Database["public"]["Enums"]["order_status_enum"] | null
          id?: string
          service_order_id?: string
          to_status?: Database["public"]["Enums"]["order_status_enum"]
        }
        Relationships: [
          {
            foreignKeyName: "order_status_history_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_status_history_service_order_id_fkey"
            columns: ["service_order_id"]
            isOneToOne: false
            referencedRelation: "service_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      order_statuses: {
        Row: {
          code: string
          color: string | null
          group_id: string | null
          id: string
          is_paid_required: boolean | null
          is_terminal: boolean | null
          name: string
          organization_id: string
          sort_order: number | null
        }
        Insert: {
          code: string
          color?: string | null
          group_id?: string | null
          id?: string
          is_paid_required?: boolean | null
          is_terminal?: boolean | null
          name: string
          organization_id: string
          sort_order?: number | null
        }
        Update: {
          code?: string
          color?: string | null
          group_id?: string | null
          id?: string
          is_paid_required?: boolean | null
          is_terminal?: boolean | null
          name?: string
          organization_id?: string
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "order_statuses_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "order_status_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_statuses_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      order_types: {
        Row: {
          code: string
          id: string
          is_active: boolean | null
          name: string
          organization_id: string
          sort_order: number | null
        }
        Insert: {
          code: string
          id?: string
          is_active?: boolean | null
          name: string
          organization_id: string
          sort_order?: number | null
        }
        Update: {
          code?: string
          id?: string
          is_active?: boolean | null
          name?: string
          organization_id?: string
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "order_types_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          address: string | null
          created_at: string
          email: string | null
          id: string
          legal_name: string | null
          name: string
          phone: string | null
          status: string | null
          tax_id: string | null
          timezone: string | null
          updated_at: string
        }
        Insert: {
          address?: string | null
          created_at?: string
          email?: string | null
          id?: string
          legal_name?: string | null
          name: string
          phone?: string | null
          status?: string | null
          tax_id?: string | null
          timezone?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          created_at?: string
          email?: string | null
          id?: string
          legal_name?: string | null
          name?: string
          phone?: string | null
          status?: string | null
          tax_id?: string | null
          timezone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      payment_methods: {
        Row: {
          code: string
          id: string
          is_active: boolean | null
          name: string
          organization_id: string
        }
        Insert: {
          code: string
          id?: string
          is_active?: boolean | null
          name: string
          organization_id: string
        }
        Update: {
          code?: string
          id?: string
          is_active?: boolean | null
          name?: string
          organization_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_methods_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_entries: {
        Row: {
          amount: number
          comment: string | null
          created_at: string
          entry_type: Database["public"]["Enums"]["payroll_entry_type_enum"]
          id: string
          is_auto_generated: boolean | null
          location_id: string | null
          organization_id: string
          period_id: string | null
          source_id: string | null
          source_type: string | null
          user_id: string
        }
        Insert: {
          amount?: number
          comment?: string | null
          created_at?: string
          entry_type: Database["public"]["Enums"]["payroll_entry_type_enum"]
          id?: string
          is_auto_generated?: boolean | null
          location_id?: string | null
          organization_id: string
          period_id?: string | null
          source_id?: string | null
          source_type?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          comment?: string | null
          created_at?: string
          entry_type?: Database["public"]["Enums"]["payroll_entry_type_enum"]
          id?: string
          is_auto_generated?: boolean | null
          location_id?: string | null
          organization_id?: string
          period_id?: string | null
          source_id?: string | null
          source_type?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payroll_entries_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_entries_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_entries_period_id_fkey"
            columns: ["period_id"]
            isOneToOne: false
            referencedRelation: "payroll_periods"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_entries_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_periods: {
        Row: {
          closed_at: string | null
          closed_by: string | null
          id: string
          location_id: string | null
          month: number
          organization_id: string
          period_from: string | null
          period_to: string | null
          status: string | null
          year: number
        }
        Insert: {
          closed_at?: string | null
          closed_by?: string | null
          id?: string
          location_id?: string | null
          month: number
          organization_id: string
          period_from?: string | null
          period_to?: string | null
          status?: string | null
          year: number
        }
        Update: {
          closed_at?: string | null
          closed_by?: string | null
          id?: string
          location_id?: string | null
          month?: number
          organization_id?: string
          period_from?: string | null
          period_to?: string | null
          status?: string | null
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "payroll_periods_closed_by_fkey"
            columns: ["closed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_periods_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_periods_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      product_categories: {
        Row: {
          id: string
          is_active: boolean | null
          name: string
          organization_id: string
          parent_id: string | null
          sort_order: number | null
        }
        Insert: {
          id?: string
          is_active?: boolean | null
          name: string
          organization_id: string
          parent_id?: string | null
          sort_order?: number | null
        }
        Update: {
          id?: string
          is_active?: boolean | null
          name?: string
          organization_id?: string
          parent_id?: string | null
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "product_categories_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_categories_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "product_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          barcode: string | null
          category_id: string | null
          created_at: string
          description: string | null
          id: string
          is_active: boolean | null
          is_service: boolean | null
          name: string
          organization_id: string
          purchase_price: number | null
          sale_price: number | null
          sku: string | null
          type: string | null
          unit: string | null
          updated_at: string
        }
        Insert: {
          barcode?: string | null
          category_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          is_service?: boolean | null
          name: string
          organization_id: string
          purchase_price?: number | null
          sale_price?: number | null
          sku?: string | null
          type?: string | null
          unit?: string | null
          updated_at?: string
        }
        Update: {
          barcode?: string | null
          category_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          is_service?: boolean | null
          name?: string
          organization_id?: string
          purchase_price?: number | null
          sale_price?: number | null
          sku?: string | null
          type?: string | null
          unit?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "product_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          auth_user_id: string | null
          avatar_url: string | null
          created_at: string
          email: string | null
          employee_code: string | null
          full_name: string
          id: string
          organization_id: string | null
          phone: string | null
          status: string | null
          updated_at: string
        }
        Insert: {
          auth_user_id?: string | null
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          employee_code?: string | null
          full_name: string
          id?: string
          organization_id?: string | null
          phone?: string | null
          status?: string | null
          updated_at?: string
        }
        Update: {
          auth_user_id?: string | null
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          employee_code?: string | null
          full_name?: string
          id?: string
          organization_id?: string | null
          phone?: string | null
          status?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      reconciliation_acts: {
        Row: {
          amount_in: number | null
          amount_out: number | null
          balance: number | null
          counterparty_id: string
          created_at: string
          file_url: string | null
          id: string
          organization_id: string
          period_from: string | null
          period_to: string | null
          status: string | null
        }
        Insert: {
          amount_in?: number | null
          amount_out?: number | null
          balance?: number | null
          counterparty_id: string
          created_at?: string
          file_url?: string | null
          id?: string
          organization_id: string
          period_from?: string | null
          period_to?: string | null
          status?: string | null
        }
        Update: {
          amount_in?: number | null
          amount_out?: number | null
          balance?: number | null
          counterparty_id?: string
          created_at?: string
          file_url?: string | null
          id?: string
          organization_id?: string
          period_from?: string | null
          period_to?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reconciliation_acts_counterparty_id_fkey"
            columns: ["counterparty_id"]
            isOneToOne: false
            referencedRelation: "counterparties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reconciliation_acts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      report_presets: {
        Row: {
          created_at: string
          filters_json: Json | null
          id: string
          is_default: boolean | null
          name: string
          organization_id: string
          report_code: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          filters_json?: Json | null
          id?: string
          is_default?: boolean | null
          name: string
          organization_id: string
          report_code: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          filters_json?: Json | null
          id?: string
          is_default?: boolean | null
          name?: string
          organization_id?: string
          report_code?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "report_presets_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "report_presets_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_receipt_items: {
        Row: {
          created_at: string
          discount: number | null
          id: string
          name_snapshot: string
          price: number | null
          product_id: string | null
          quantity: number | null
          receipt_id: string
          total: number | null
        }
        Insert: {
          created_at?: string
          discount?: number | null
          id?: string
          name_snapshot: string
          price?: number | null
          product_id?: string | null
          quantity?: number | null
          receipt_id: string
          total?: number | null
        }
        Update: {
          created_at?: string
          discount?: number | null
          id?: string
          name_snapshot?: string
          price?: number | null
          product_id?: string | null
          quantity?: number | null
          receipt_id?: string
          total?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "sales_receipt_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_receipt_items_receipt_id_fkey"
            columns: ["receipt_id"]
            isOneToOne: false
            referencedRelation: "sales_receipts"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_receipts: {
        Row: {
          cashier_id: string | null
          counterparty_id: string | null
          created_at: string
          id: string
          location_id: string
          number: string
          organization_id: string
          payment_method: string | null
          total_amount: number | null
        }
        Insert: {
          cashier_id?: string | null
          counterparty_id?: string | null
          created_at?: string
          id?: string
          location_id: string
          number: string
          organization_id: string
          payment_method?: string | null
          total_amount?: number | null
        }
        Update: {
          cashier_id?: string | null
          counterparty_id?: string | null
          created_at?: string
          id?: string
          location_id?: string
          number?: string
          organization_id?: string
          payment_method?: string | null
          total_amount?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "sales_receipts_cashier_id_fkey"
            columns: ["cashier_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_receipts_counterparty_id_fkey"
            columns: ["counterparty_id"]
            isOneToOne: false
            referencedRelation: "counterparties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_receipts_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_receipts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      service_order_failures: {
        Row: {
          custom_failure_text: string | null
          failure_catalog_id: string | null
          id: string
          position_no: number | null
          service_order_id: string
        }
        Insert: {
          custom_failure_text?: string | null
          failure_catalog_id?: string | null
          id?: string
          position_no?: number | null
          service_order_id: string
        }
        Update: {
          custom_failure_text?: string | null
          failure_catalog_id?: string | null
          id?: string
          position_no?: number | null
          service_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_order_failures_failure_catalog_id_fkey"
            columns: ["failure_catalog_id"]
            isOneToOne: false
            referencedRelation: "failure_catalog"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_order_failures_service_order_id_fkey"
            columns: ["service_order_id"]
            isOneToOne: false
            referencedRelation: "service_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      service_order_photos: {
        Row: {
          created_at: string
          file_size: number | null
          file_url: string
          id: string
          mime_type: string | null
          service_order_id: string
          sort_order: number | null
          thumbnail_url: string | null
          uploaded_by: string | null
        }
        Insert: {
          created_at?: string
          file_size?: number | null
          file_url: string
          id?: string
          mime_type?: string | null
          service_order_id: string
          sort_order?: number | null
          thumbnail_url?: string | null
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          file_size?: number | null
          file_url?: string
          id?: string
          mime_type?: string | null
          service_order_id?: string
          sort_order?: number | null
          thumbnail_url?: string | null
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "service_order_photos_service_order_id_fkey"
            columns: ["service_order_id"]
            isOneToOne: false
            referencedRelation: "service_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_order_photos_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      service_orders: {
        Row: {
          ad_source_id: string | null
          apartment_snapshot: string | null
          appearance: string | null
          call_summary: string | null
          city_snapshot: string | null
          client_name_snapshot: string | null
          counterparty_id: string | null
          created_at: string
          current_status:
            | Database["public"]["Enums"]["order_status_enum"]
            | null
          deadline_at: string | null
          deleted_at: string | null
          device_brand_text: string | null
          device_id: string | null
          device_model_text: string | null
          device_type_text: string | null
          discount_type: string | null
          discount_value: number | null
          entrance_snapshot: string | null
          equipment: string | null
          estimated_price: number | null
          failure_description: string | null
          floor_snapshot: string | null
          house_snapshot: string | null
          id: string
          is_closed: boolean | null
          location_id: string
          manager_id: string | null
          master_id: string | null
          number: string
          order_type_id: string | null
          organization_id: string
          paid_amount: number | null
          payment_state: string | null
          phone_snapshot: string | null
          received_at: string | null
          serial_number_text: string | null
          service_price: number | null
          street_snapshot: string | null
          total_amount: number | null
          updated_at: string
          verdict: string | null
        }
        Insert: {
          ad_source_id?: string | null
          apartment_snapshot?: string | null
          appearance?: string | null
          call_summary?: string | null
          city_snapshot?: string | null
          client_name_snapshot?: string | null
          counterparty_id?: string | null
          created_at?: string
          current_status?:
            | Database["public"]["Enums"]["order_status_enum"]
            | null
          deadline_at?: string | null
          deleted_at?: string | null
          device_brand_text?: string | null
          device_id?: string | null
          device_model_text?: string | null
          device_type_text?: string | null
          discount_type?: string | null
          discount_value?: number | null
          entrance_snapshot?: string | null
          equipment?: string | null
          estimated_price?: number | null
          failure_description?: string | null
          floor_snapshot?: string | null
          house_snapshot?: string | null
          id?: string
          is_closed?: boolean | null
          location_id: string
          manager_id?: string | null
          master_id?: string | null
          number: string
          order_type_id?: string | null
          organization_id: string
          paid_amount?: number | null
          payment_state?: string | null
          phone_snapshot?: string | null
          received_at?: string | null
          serial_number_text?: string | null
          service_price?: number | null
          street_snapshot?: string | null
          total_amount?: number | null
          updated_at?: string
          verdict?: string | null
        }
        Update: {
          ad_source_id?: string | null
          apartment_snapshot?: string | null
          appearance?: string | null
          call_summary?: string | null
          city_snapshot?: string | null
          client_name_snapshot?: string | null
          counterparty_id?: string | null
          created_at?: string
          current_status?:
            | Database["public"]["Enums"]["order_status_enum"]
            | null
          deadline_at?: string | null
          deleted_at?: string | null
          device_brand_text?: string | null
          device_id?: string | null
          device_model_text?: string | null
          device_type_text?: string | null
          discount_type?: string | null
          discount_value?: number | null
          entrance_snapshot?: string | null
          equipment?: string | null
          estimated_price?: number | null
          failure_description?: string | null
          floor_snapshot?: string | null
          house_snapshot?: string | null
          id?: string
          is_closed?: boolean | null
          location_id?: string
          manager_id?: string | null
          master_id?: string | null
          number?: string
          order_type_id?: string | null
          organization_id?: string
          paid_amount?: number | null
          payment_state?: string | null
          phone_snapshot?: string | null
          received_at?: string | null
          serial_number_text?: string | null
          service_price?: number | null
          street_snapshot?: string | null
          total_amount?: number | null
          updated_at?: string
          verdict?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "service_orders_ad_source_id_fkey"
            columns: ["ad_source_id"]
            isOneToOne: false
            referencedRelation: "ad_sources"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_orders_counterparty_id_fkey"
            columns: ["counterparty_id"]
            isOneToOne: false
            referencedRelation: "counterparties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_orders_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "devices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_orders_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_orders_manager_id_fkey"
            columns: ["manager_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_orders_master_id_fkey"
            columns: ["master_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_orders_order_type_id_fkey"
            columns: ["order_type_id"]
            isOneToOne: false
            referencedRelation: "order_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_orders_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      stock_balances: {
        Row: {
          id: string
          product_id: string
          quantity: number | null
          reserved_quantity: number | null
          updated_at: string
          warehouse_id: string
        }
        Insert: {
          id?: string
          product_id: string
          quantity?: number | null
          reserved_quantity?: number | null
          updated_at?: string
          warehouse_id: string
        }
        Update: {
          id?: string
          product_id?: string
          quantity?: number | null
          reserved_quantity?: number | null
          updated_at?: string
          warehouse_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stock_balances_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_balances_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      task_comments: {
        Row: {
          content: string
          created_at: string
          id: string
          task_id: string
          user_id: string | null
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          task_id: string
          user_id?: string | null
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          task_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "task_comments_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_comments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      task_watchers: {
        Row: {
          id: string
          task_id: string
          user_id: string
        }
        Insert: {
          id?: string
          task_id: string
          user_id: string
        }
        Update: {
          id?: string
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_watchers_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_watchers_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          assignee_id: string | null
          completed_at: string | null
          created_at: string
          created_by: string | null
          deadline: string | null
          deleted_at: string | null
          description: string | null
          id: string
          organization_id: string
          status: Database["public"]["Enums"]["task_status_enum"] | null
          title: string
          updated_at: string
        }
        Insert: {
          assignee_id?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          deadline?: string | null
          deleted_at?: string | null
          description?: string | null
          id?: string
          organization_id: string
          status?: Database["public"]["Enums"]["task_status_enum"] | null
          title: string
          updated_at?: string
        }
        Update: {
          assignee_id?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          deadline?: string | null
          deleted_at?: string | null
          description?: string | null
          id?: string
          organization_id?: string
          status?: Database["public"]["Enums"]["task_status_enum"] | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_assignee_id_fkey"
            columns: ["assignee_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      transaction_articles: {
        Row: {
          created_at: string
          id: string
          is_active: boolean | null
          name: string
          organization_id: string
          type: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean | null
          name: string
          organization_id: string
          type: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean | null
          name?: string
          organization_id?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "transaction_articles_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ui_themes: {
        Row: {
          accent_color: string | null
          config_json: Json | null
          created_at: string
          id: string
          is_system: boolean | null
          menu_color: string | null
          mode: string | null
          name: string
          organization_id: string | null
        }
        Insert: {
          accent_color?: string | null
          config_json?: Json | null
          created_at?: string
          id?: string
          is_system?: boolean | null
          menu_color?: string | null
          mode?: string | null
          name: string
          organization_id?: string | null
        }
        Update: {
          accent_color?: string | null
          config_json?: Json | null
          created_at?: string
          id?: string
          is_system?: boolean | null
          menu_color?: string | null
          mode?: string | null
          name?: string
          organization_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ui_themes_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_locations: {
        Row: {
          id: string
          is_default: boolean | null
          location_id: string
          user_id: string
        }
        Insert: {
          id?: string
          is_default?: boolean | null
          location_id: string
          user_id: string
        }
        Update: {
          id?: string
          is_default?: boolean | null
          location_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_locations_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_locations_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_ui_preferences: {
        Row: {
          auto_theme: boolean | null
          compact_mode: boolean | null
          created_at: string
          font_scale: number | null
          id: string
          menu_position: string | null
          theme_id: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          auto_theme?: boolean | null
          compact_mode?: boolean | null
          created_at?: string
          font_scale?: number | null
          id?: string
          menu_position?: string | null
          theme_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          auto_theme?: boolean | null
          compact_mode?: boolean | null
          created_at?: string
          font_scale?: number | null
          id?: string
          menu_position?: string | null
          theme_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_ui_preferences_theme_id_fkey"
            columns: ["theme_id"]
            isOneToOne: false
            referencedRelation: "ui_themes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_ui_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      warehouses: {
        Row: {
          created_at: string
          id: string
          is_active: boolean | null
          location_id: string | null
          name: string
          organization_id: string
          type: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean | null
          location_id?: string | null
          name: string
          organization_id: string
          type?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean | null
          location_id?: string | null
          name?: string
          organization_id?: string
          type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "warehouses_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warehouses_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      address_type_enum: "home" | "work" | "delivery" | "other"
      app_role:
        | "owner"
        | "admin"
        | "manager"
        | "engineer"
        | "cashier"
        | "marketer"
        | "accountant"
        | "operator"
        | "observer"
      call_direction: "incoming" | "outgoing"
      contact_type_enum: "phone" | "email" | "telegram" | "whatsapp"
      counterparty_type_enum:
        | "individual"
        | "legal_entity"
        | "supplier"
        | "partner"
        | "employee"
      line_item_type_enum:
        | "work"
        | "product"
        | "service"
        | "system"
        | "master_accrual"
        | "discount"
      order_status_enum:
        | "new"
        | "in_progress"
        | "pending"
        | "ready"
        | "issued"
        | "cancelled"
        | "closed"
      payroll_entry_type_enum: "salary" | "bonus" | "penalty" | "auto_accrual"
      task_status_enum: "new" | "in_progress" | "deferred" | "completed"
      transaction_direction: "income" | "expense" | "transfer"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      address_type_enum: ["home", "work", "delivery", "other"],
      app_role: [
        "owner",
        "admin",
        "manager",
        "engineer",
        "cashier",
        "marketer",
        "accountant",
        "operator",
        "observer",
      ],
      call_direction: ["incoming", "outgoing"],
      contact_type_enum: ["phone", "email", "telegram", "whatsapp"],
      counterparty_type_enum: [
        "individual",
        "legal_entity",
        "supplier",
        "partner",
        "employee",
      ],
      line_item_type_enum: [
        "work",
        "product",
        "service",
        "system",
        "master_accrual",
        "discount",
      ],
      order_status_enum: [
        "new",
        "in_progress",
        "pending",
        "ready",
        "issued",
        "cancelled",
        "closed",
      ],
      payroll_entry_type_enum: ["salary", "bonus", "penalty", "auto_accrual"],
      task_status_enum: ["new", "in_progress", "deferred", "completed"],
      transaction_direction: ["income", "expense", "transfer"],
    },
  },
} as const
