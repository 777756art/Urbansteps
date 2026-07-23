export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled";

export type ReviewStatus = "pending" | "approved";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          phone: string | null;
          email: string | null;
          is_admin: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          phone?: string | null;
          email?: string | null;
          is_admin?: boolean;
        };
        Update: {
          full_name?: string | null;
          phone?: string | null;
          email?: string | null;
          is_admin?: boolean;
        };
        Relationships: [];
      };
      categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          image_url: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          image_url?: string | null;
        };
        Update: {
          name?: string;
          slug?: string;
          image_url?: string | null;
        };
        Relationships: [];
      };
      products: {
        Row: {
          id: string;
          category_id: string;
          name: string;
          slug: string;
          description: string | null;
          price: number;
          compare_at_price: number | null;
          sku: string | null;
          stock_quantity: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          category_id: string;
          name: string;
          slug: string;
          description?: string | null;
          price: number;
          compare_at_price?: number | null;
          sku?: string | null;
          stock_quantity?: number;
          is_active?: boolean;
        };
        Update: {
          category_id?: string;
          name?: string;
          slug?: string;
          description?: string | null;
          price?: number;
          compare_at_price?: number | null;
          sku?: string | null;
          stock_quantity?: number;
          is_active?: boolean;
        };
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          }
        ];
      };
      product_images: {
        Row: {
          id: string;
          product_id: string;
          image_url: string;
          alt_text: string | null;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          product_id: string;
          image_url: string;
          alt_text?: string | null;
          sort_order?: number;
        };
        Update: {
          image_url?: string;
          alt_text?: string | null;
          sort_order?: number;
        };
        Relationships: [
          {
            foreignKeyName: "product_images_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          }
        ];
      };
      product_sizes: {
        Row: {
          id: string;
          product_id: string;
          size: string;
          stock_quantity: number;
        };
        Insert: {
          id?: string;
          product_id: string;
          size: string;
          stock_quantity?: number;
        };
        Update: {
          size?: string;
          stock_quantity?: number;
        };
        Relationships: [
          {
            foreignKeyName: "product_sizes_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          }
        ];
      };
      addresses: {
        Row: {
          id: string;
          user_id: string;
          full_name: string;
          phone: string;
          address_line1: string;
          address_line2: string | null;
          city: string;
          state: string;
          postal_code: string;
          country: string;
          is_default: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          full_name: string;
          phone: string;
          address_line1: string;
          address_line2?: string | null;
          city: string;
          state: string;
          postal_code: string;
          country?: string;
          is_default?: boolean;
        };
        Update: {
          full_name?: string;
          phone?: string;
          address_line1?: string;
          address_line2?: string | null;
          city?: string;
          state?: string;
          postal_code?: string;
          country?: string;
          is_default?: boolean;
        };
        Relationships: [
          {
            foreignKeyName: "addresses_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      cart_items: {
        Row: {
          id: string;
          user_id: string;
          product_id: string;
          size: string | null;
          quantity: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          product_id: string;
          size?: string | null;
          quantity?: number;
        };
        Update: {
          size?: string | null;
          quantity?: number;
        };
        Relationships: [
          {
            foreignKeyName: "cart_items_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "cart_items_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      orders: {
        Row: {
          id: string;
          user_id: string;
          order_number: string;
          status: OrderStatus;
          payment_method: string;
          total_amount: number;
          shipping_address: Record<string, unknown>;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          status?: OrderStatus;
          payment_method?: string;
          total_amount: number;
          shipping_address: Record<string, unknown>;
        };
        Update: {
          status?: OrderStatus;
        };
        Relationships: [
          {
            foreignKeyName: "orders_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          product_id: string | null;
          product_name: string;
          size: string | null;
          unit_price: number;
          quantity: number;
        };
        Insert: {
          id?: string;
          order_id: string;
          product_id?: string | null;
          product_name: string;
          size?: string | null;
          unit_price: number;
          quantity: number;
        };
        Update: {
          order_id?: string;
          product_id?: string | null;
          product_name?: string;
          size?: string | null;
          unit_price?: number;
          quantity?: number;
        };
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey";
            columns: ["order_id"];
            isOneToOne: false;
            referencedRelation: "orders";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "order_items_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          }
        ];
      };
      reviews: {
        Row: {
          id: string;
          product_id: string;
          user_id: string | null;
          customer_name: string;
          rating: number;
          review_text: string;
          status: ReviewStatus;
          created_at: string;
        };
        Insert: {
          id?: string;
          product_id: string;
          user_id?: string | null;
          customer_name: string;
          rating: number;
          review_text: string;
          status?: ReviewStatus;
        };
        Update: {
          status?: ReviewStatus;
        };
        Relationships: [
          {
            foreignKeyName: "reviews_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "reviews_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      store_settings: {
        Row: {
          id: number;
          store_name: string;
          store_email: string | null;
          phone_number: string | null;
          store_address: string | null;
          logo_url: string | null;
          cod_enabled: boolean;
          upi_enabled: boolean;
          card_enabled: boolean;
          netbanking_enabled: boolean;
          delivery_charge: number;
          free_shipping_threshold: number | null;
          estimated_delivery_time: string | null;
          shipping_zones: string | null;
          notify_new_order: boolean;
          notify_low_stock: boolean;
          updated_at: string;
        };
        Insert: {
          id?: number;
          store_name?: string;
          store_email?: string | null;
          phone_number?: string | null;
          store_address?: string | null;
          logo_url?: string | null;
          cod_enabled?: boolean;
          upi_enabled?: boolean;
          card_enabled?: boolean;
          netbanking_enabled?: boolean;
          delivery_charge?: number;
          free_shipping_threshold?: number | null;
          estimated_delivery_time?: string | null;
          shipping_zones?: string | null;
          notify_new_order?: boolean;
          notify_low_stock?: boolean;
        };
        Update: {
          store_name?: string;
          store_email?: string | null;
          phone_number?: string | null;
          store_address?: string | null;
          logo_url?: string | null;
          cod_enabled?: boolean;
          upi_enabled?: boolean;
          card_enabled?: boolean;
          netbanking_enabled?: boolean;
          delivery_charge?: number;
          free_shipping_threshold?: number | null;
          estimated_delivery_time?: string | null;
          shipping_zones?: string | null;
          notify_new_order?: boolean;
          notify_low_stock?: boolean;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      place_order: {
        Args: {
          p_shipping_address: Record<string, unknown>;
          p_cart_item_ids?: string[] | null;
        };
        Returns: Database["public"]["Tables"]["orders"]["Row"];
      };
      is_admin: {
        Args: Record<string, never>;
        Returns: boolean;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
