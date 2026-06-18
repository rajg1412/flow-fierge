export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      projects: {
        Row: {
          active_deployment_id: string | null;
          auto_deploy_enabled: boolean;
          branch: string;
          build_command: string | null;
          created_at: string;
          id: string;
          name: string;
          repo_full_name: string;
          start_command: string | null;
          subdomain: string;
          user_id: string;
          webhook_secret: string | null;
        };
        Insert: {
          active_deployment_id?: string | null;
          auto_deploy_enabled?: boolean;
          build_command?: string | null;
          created_at?: string;
          id?: string;
          name: string;
          repo_full_name: string;
          start_command?: string | null;
          subdomain: string;
          user_id: string;
          webhook_secret?: string | null;
          branch?: string;
        };
        Update: {
          active_deployment_id?: string | null;
          auto_deploy_enabled?: boolean;
          build_command?: string | null;
          created_at?: string;
          id?: string;
          name?: string;
          repo_full_name?: string;
          start_command?: string | null;
          subdomain?: string;
          user_id?: string;
          webhook_secret?: string | null;
          branch?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
