export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: { id: string; role: "client" | "provider" | "admin"; full_name: string | null; avatar_url: string | null; created_at: string; updated_at: string };
        Insert: { id: string; role?: "client" | "provider" | "admin"; full_name?: string | null; avatar_url?: string | null };
        Update: { role?: "client" | "provider" | "admin"; full_name?: string | null; avatar_url?: string | null };
      };
      providers: {
        Row: { id: string; profile_id: string; business_name: string; slug: string; description: string; verified: boolean; location: string; created_at: string; updated_at: string };
        Insert: { profile_id: string; business_name: string; slug: string; description: string; verified?: boolean; location: string };
        Update: Partial<{ business_name: string; slug: string; description: string; verified: boolean; location: string }>;
      };
    };
  };
};
