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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      campanhas: {
        Row: {
          canal_envio: string
          created_at: string
          filtro_utilizado: string | null
          id: string
          imagem_url: string | null
          mensagem_texto: string
          nome_campanha: string
          status: string
          user_id: string
        }
        Insert: {
          canal_envio?: string
          created_at?: string
          filtro_utilizado?: string | null
          id?: string
          imagem_url?: string | null
          mensagem_texto: string
          nome_campanha: string
          status?: string
          user_id: string
        }
        Update: {
          canal_envio?: string
          created_at?: string
          filtro_utilizado?: string | null
          id?: string
          imagem_url?: string | null
          mensagem_texto?: string
          nome_campanha?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      documents_ead: {
        Row: {
          content: string
          created_at: string
          descricao_problema: string | null
          id: string
          requisicao_seguranca: string | null
          solucao: string | null
          tags: string[] | null
          tempo_expiracao: string | null
          user_id: string
          visual_problema: string | null
        }
        Insert: {
          content: string
          created_at?: string
          descricao_problema?: string | null
          id?: string
          requisicao_seguranca?: string | null
          solucao?: string | null
          tags?: string[] | null
          tempo_expiracao?: string | null
          user_id: string
          visual_problema?: string | null
        }
        Update: {
          content?: string
          created_at?: string
          descricao_problema?: string | null
          id?: string
          requisicao_seguranca?: string | null
          solucao?: string | null
          tags?: string[] | null
          tempo_expiracao?: string | null
          user_id?: string
          visual_problema?: string | null
        }
        Relationships: []
      }
      documents_sv: {
        Row: {
          content: string
          created_at: string
          descricao_problema: string | null
          id: string
          requisicao_seguranca: string | null
          solucao: string | null
          tags: string[] | null
          tempo_expiracao: string | null
          user_id: string
          visual_problema: string | null
        }
        Insert: {
          content: string
          created_at?: string
          descricao_problema?: string | null
          id?: string
          requisicao_seguranca?: string | null
          solucao?: string | null
          tags?: string[] | null
          tempo_expiracao?: string | null
          user_id: string
          visual_problema?: string | null
        }
        Update: {
          content?: string
          created_at?: string
          descricao_problema?: string | null
          id?: string
          requisicao_seguranca?: string | null
          solucao?: string | null
          tags?: string[] | null
          tempo_expiracao?: string | null
          user_id?: string
          visual_problema?: string | null
        }
        Relationships: []
      }
      exames_teoricos: {
        Row: {
          created_at: string
          data_prova: string
          horario: string
          id: string
          imagens_cameras: Json | null
          link_gravacao: string | null
          nome_cfc: string
          status: string
          user_id: string
        }
        Insert: {
          created_at?: string
          data_prova: string
          horario: string
          id?: string
          imagens_cameras?: Json | null
          link_gravacao?: string | null
          nome_cfc: string
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          data_prova?: string
          horario?: string
          id?: string
          imagens_cameras?: Json | null
          link_gravacao?: string | null
          nome_cfc?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      leads: {
        Row: {
          created_at: string
          id: string
          nome: string
          origem: string | null
          tags: string[] | null
          telefone: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          nome: string
          origem?: string | null
          tags?: string[] | null
          telefone: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          nome?: string
          origem?: string | null
          tags?: string[] | null
          telefone?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
