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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      agent_profiles: {
        Row: {
          acceptance_rate: number | null
          bvn: string | null
          city_id: string | null
          created_at: string
          drivers_licence_url: string | null
          guarantor_name: string | null
          guarantor_phone: string | null
          is_online: boolean
          kyc_status: Database["public"]["Enums"]["kyc_status"]
          last_lat: number | null
          last_lng: number | null
          last_seen_at: string | null
          nin: string | null
          rating_avg: number | null
          rating_count: number
          total_jobs: number
          updated_at: string
          user_id: string
          vehicle_type: string | null
        }
        Insert: {
          acceptance_rate?: number | null
          bvn?: string | null
          city_id?: string | null
          created_at?: string
          drivers_licence_url?: string | null
          guarantor_name?: string | null
          guarantor_phone?: string | null
          is_online?: boolean
          kyc_status?: Database["public"]["Enums"]["kyc_status"]
          last_lat?: number | null
          last_lng?: number | null
          last_seen_at?: string | null
          nin?: string | null
          rating_avg?: number | null
          rating_count?: number
          total_jobs?: number
          updated_at?: string
          user_id: string
          vehicle_type?: string | null
        }
        Update: {
          acceptance_rate?: number | null
          bvn?: string | null
          city_id?: string | null
          created_at?: string
          drivers_licence_url?: string | null
          guarantor_name?: string | null
          guarantor_phone?: string | null
          is_online?: boolean
          kyc_status?: Database["public"]["Enums"]["kyc_status"]
          last_lat?: number | null
          last_lng?: number | null
          last_seen_at?: string | null
          nin?: string | null
          rating_avg?: number | null
          rating_count?: number
          total_jobs?: number
          updated_at?: string
          user_id?: string
          vehicle_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agent_profiles_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_messages: {
        Row: {
          body: string
          channel: Database["public"]["Enums"]["chat_channel"]
          created_at: string
          id: string
          sender_id: string | null
          thread_id: string
        }
        Insert: {
          body: string
          channel?: Database["public"]["Enums"]["chat_channel"]
          created_at?: string
          id?: string
          sender_id?: string | null
          thread_id: string
        }
        Update: {
          body?: string
          channel?: Database["public"]["Enums"]["chat_channel"]
          created_at?: string
          id?: string
          sender_id?: string | null
          thread_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "chat_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_threads: {
        Row: {
          created_at: string
          id: string
          order_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          order_id: string
        }
        Update: {
          created_at?: string
          id?: string
          order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_threads_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "available_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_threads_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      cities: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          name: string
          state: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          state: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          state?: string
        }
        Relationships: []
      }
      disputes: {
        Row: {
          created_at: string
          description: string | null
          evidence_urls: string[] | null
          id: string
          order_id: string
          raised_by: string
          reason: string
          resolution_notes: string | null
          resolved_at: string | null
          resolved_by: string | null
          status: Database["public"]["Enums"]["dispute_status"]
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          evidence_urls?: string[] | null
          id?: string
          order_id: string
          raised_by: string
          reason: string
          resolution_notes?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: Database["public"]["Enums"]["dispute_status"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          evidence_urls?: string[] | null
          id?: string
          order_id?: string
          raised_by?: string
          reason?: string
          resolution_notes?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: Database["public"]["Enums"]["dispute_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "disputes_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "available_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "disputes_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      order_events: {
        Row: {
          actor_id: string | null
          created_at: string
          event_type: string
          id: string
          order_id: string
          payload: Json | null
        }
        Insert: {
          actor_id?: string | null
          created_at?: string
          event_type: string
          id?: string
          order_id: string
          payload?: Json | null
        }
        Update: {
          actor_id?: string | null
          created_at?: string
          event_type?: string
          id?: string
          order_id?: string
          payload?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "order_events_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "available_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_events_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          agent_id: string | null
          attachment_url: string | null
          brief: string | null
          category: string | null
          city_id: string | null
          client_id: string
          created_at: string
          currency: string
          dropoff_address: string | null
          dropoff_lat: number | null
          dropoff_lng: number | null
          id: string
          pickup_address: string | null
          pickup_lat: number | null
          pickup_lng: number | null
          price_estimate_kobo: number | null
          price_final_kobo: number | null
          proof_photo_url: string | null
          proof_signature_url: string | null
          scheduled_for: string | null
          service: Database["public"]["Enums"]["service_type"]
          status: Database["public"]["Enums"]["order_status"]
          updated_at: string
          urgency: Database["public"]["Enums"]["urgency"]
        }
        Insert: {
          agent_id?: string | null
          attachment_url?: string | null
          brief?: string | null
          category?: string | null
          city_id?: string | null
          client_id: string
          created_at?: string
          currency?: string
          dropoff_address?: string | null
          dropoff_lat?: number | null
          dropoff_lng?: number | null
          id?: string
          pickup_address?: string | null
          pickup_lat?: number | null
          pickup_lng?: number | null
          price_estimate_kobo?: number | null
          price_final_kobo?: number | null
          proof_photo_url?: string | null
          proof_signature_url?: string | null
          scheduled_for?: string | null
          service: Database["public"]["Enums"]["service_type"]
          status?: Database["public"]["Enums"]["order_status"]
          updated_at?: string
          urgency?: Database["public"]["Enums"]["urgency"]
        }
        Update: {
          agent_id?: string | null
          attachment_url?: string | null
          brief?: string | null
          category?: string | null
          city_id?: string | null
          client_id?: string
          created_at?: string
          currency?: string
          dropoff_address?: string | null
          dropoff_lat?: number | null
          dropoff_lng?: number | null
          id?: string
          pickup_address?: string | null
          pickup_lat?: number | null
          pickup_lng?: number | null
          price_estimate_kobo?: number | null
          price_final_kobo?: number | null
          proof_photo_url?: string | null
          proof_signature_url?: string | null
          scheduled_for?: string | null
          service?: Database["public"]["Enums"]["service_type"]
          status?: Database["public"]["Enums"]["order_status"]
          updated_at?: string
          urgency?: Database["public"]["Enums"]["urgency"]
        }
        Relationships: [
          {
            foreignKeyName: "orders_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      pricing_rules: {
        Row: {
          base_kobo: number
          category: string | null
          city_id: string | null
          created_at: string
          id: string
          is_active: boolean
          per_kg_kobo: number
          per_km_kobo: number
          platform_fee_pct: number
          service: Database["public"]["Enums"]["service_type"]
          surge_multiplier: number
          updated_at: string
        }
        Insert: {
          base_kobo: number
          category?: string | null
          city_id?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          per_kg_kobo?: number
          per_km_kobo?: number
          platform_fee_pct?: number
          service: Database["public"]["Enums"]["service_type"]
          surge_multiplier?: number
          updated_at?: string
        }
        Update: {
          base_kobo?: number
          category?: string | null
          city_id?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          per_kg_kobo?: number
          per_km_kobo?: number
          platform_fee_pct?: number
          service?: Database["public"]["Enums"]["service_type"]
          surge_multiplier?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pricing_rules_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          country_code: string | null
          created_at: string
          full_name: string | null
          id: string
          is_diaspora: boolean
          phone: string | null
          preferred_language: string | null
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          country_code?: string | null
          created_at?: string
          full_name?: string | null
          id: string
          is_diaspora?: boolean
          phone?: string | null
          preferred_language?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          country_code?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          is_diaspora?: boolean
          phone?: string | null
          preferred_language?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      ratings: {
        Row: {
          comment: string | null
          created_at: string
          id: string
          order_id: string
          ratee_id: string
          rater_id: string
          stars: number
        }
        Insert: {
          comment?: string | null
          created_at?: string
          id?: string
          order_id: string
          ratee_id: string
          rater_id: string
          stars: number
        }
        Update: {
          comment?: string | null
          created_at?: string
          id?: string
          order_id?: string
          ratee_id?: string
          rater_id?: string
          stars?: number
        }
        Relationships: [
          {
            foreignKeyName: "ratings_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "available_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ratings_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      wallet_txns: {
        Row: {
          amount_kobo: number
          created_at: string
          currency: string
          id: string
          metadata: Json | null
          order_id: string | null
          reference: string | null
          type: Database["public"]["Enums"]["txn_type"]
          user_id: string
        }
        Insert: {
          amount_kobo: number
          created_at?: string
          currency?: string
          id?: string
          metadata?: Json | null
          order_id?: string | null
          reference?: string | null
          type: Database["public"]["Enums"]["txn_type"]
          user_id: string
        }
        Update: {
          amount_kobo?: number
          created_at?: string
          currency?: string
          id?: string
          metadata?: Json | null
          order_id?: string | null
          reference?: string | null
          type?: Database["public"]["Enums"]["txn_type"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wallet_txns_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "available_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wallet_txns_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      wallets: {
        Row: {
          balance_kobo: number
          created_at: string
          currency: string
          held_kobo: number
          updated_at: string
          user_id: string
        }
        Insert: {
          balance_kobo?: number
          created_at?: string
          currency?: string
          held_kobo?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          balance_kobo?: number
          created_at?: string
          currency?: string
          held_kobo?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      available_orders: {
        Row: {
          category: string | null
          city_id: string | null
          created_at: string | null
          id: string | null
          price_estimate_kobo: number | null
          service: Database["public"]["Enums"]["service_type"] | null
          status: Database["public"]["Enums"]["order_status"] | null
        }
        Insert: {
          category?: string | null
          city_id?: string | null
          created_at?: string | null
          id?: string | null
          price_estimate_kobo?: number | null
          service?: Database["public"]["Enums"]["service_type"] | null
          status?: Database["public"]["Enums"]["order_status"] | null
        }
        Update: {
          category?: string | null
          city_id?: string | null
          created_at?: string | null
          id?: string | null
          price_estimate_kobo?: number | null
          service?: Database["public"]["Enums"]["service_type"] | null
          status?: Database["public"]["Enums"]["order_status"] | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      public_pricing: {
        Row: {
          base_kobo: number | null
          category: string | null
          city_id: string | null
          created_at: string | null
          id: string | null
          is_active: boolean | null
          per_kg_kobo: number | null
          per_km_kobo: number | null
          service: Database["public"]["Enums"]["service_type"] | null
          updated_at: string | null
        }
        Insert: {
          base_kobo?: number | null
          category?: string | null
          city_id?: string | null
          created_at?: string | null
          id?: string | null
          is_active?: boolean | null
          per_kg_kobo?: number | null
          per_km_kobo?: number | null
          service?: Database["public"]["Enums"]["service_type"] | null
          updated_at?: string | null
        }
        Update: {
          base_kobo?: number | null
          category?: string | null
          city_id?: string | null
          created_at?: string | null
          id?: string | null
          is_active?: boolean | null
          per_kg_kobo?: number | null
          per_km_kobo?: number | null
          service?: Database["public"]["Enums"]["service_type"] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pricing_rules_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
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
      app_role: "client" | "agent" | "admin"
      chat_channel: "app" | "whatsapp"
      dispute_status:
        | "open"
        | "under_review"
        | "resolved_client"
        | "resolved_agent"
        | "closed"
      kyc_status: "not_started" | "submitted" | "verified" | "rejected"
      order_status:
        | "draft"
        | "pending_payment"
        | "assigning"
        | "assigned"
        | "enroute"
        | "arrived"
        | "in_progress"
        | "proof_submitted"
        | "completed"
        | "cancelled"
        | "disputed"
      service_type: "errand" | "courier"
      txn_type:
        | "topup"
        | "hold"
        | "release"
        | "refund"
        | "payout"
        | "fee"
        | "adjustment"
      urgency: "asap" | "today" | "scheduled"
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
      app_role: ["client", "agent", "admin"],
      chat_channel: ["app", "whatsapp"],
      dispute_status: [
        "open",
        "under_review",
        "resolved_client",
        "resolved_agent",
        "closed",
      ],
      kyc_status: ["not_started", "submitted", "verified", "rejected"],
      order_status: [
        "draft",
        "pending_payment",
        "assigning",
        "assigned",
        "enroute",
        "arrived",
        "in_progress",
        "proof_submitted",
        "completed",
        "cancelled",
        "disputed",
      ],
      service_type: ["errand", "courier"],
      txn_type: [
        "topup",
        "hold",
        "release",
        "refund",
        "payout",
        "fee",
        "adjustment",
      ],
      urgency: ["asap", "today", "scheduled"],
    },
  },
} as const
