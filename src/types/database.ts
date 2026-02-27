export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      communities: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          logo_url: string | null;
          logo_public_id: string | null;
          settings: Json;
          max_members: number;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string | null;
          logo_url?: string | null;
          logo_public_id?: string | null;
          settings?: Json;
          max_members?: number;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string | null;
          logo_url?: string | null;
          logo_public_id?: string | null;
          settings?: Json;
          max_members?: number;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      users: {
        Row: {
          id: string;
          email: string;
          full_name: string;
          avatar_url: string | null;
          avatar_public_id: string | null;
          birth_date: string | null;
          bio: string | null;
          location: string | null;
          phone: string | null;
          preferences: Json;
          auth_provider: string;
          last_login: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          full_name: string;
          avatar_url?: string | null;
          avatar_public_id?: string | null;
          birth_date?: string | null;
          bio?: string | null;
          location?: string | null;
          phone?: string | null;
          preferences?: Json;
          auth_provider?: string;
          last_login?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string;
          avatar_url?: string | null;
          avatar_public_id?: string | null;
          birth_date?: string | null;
          bio?: string | null;
          location?: string | null;
          phone?: string | null;
          preferences?: Json;
          auth_provider?: string;
          last_login?: string | null;
          created_at?: string;
        };
      };
      memberships: {
        Row: {
          id: string;
          community_id: string;
          user_id: string;
          role: 'admin' | 'moderator' | 'member' | 'guest';
          status: 'active' | 'suspended' | 'pending';
          joined_at: string;
          invited_by: string | null;
          last_active: string | null;
        };
        Insert: {
          id?: string;
          community_id: string;
          user_id: string;
          role?: 'admin' | 'moderator' | 'member' | 'guest';
          status?: 'active' | 'suspended' | 'pending';
          joined_at?: string;
          invited_by?: string | null;
          last_active?: string | null;
        };
        Update: {
          id?: string;
          community_id?: string;
          user_id?: string;
          role?: 'admin' | 'moderator' | 'member' | 'guest';
          status?: 'active' | 'suspended' | 'pending';
          joined_at?: string;
          invited_by?: string | null;
          last_active?: string | null;
        };
      };
      invitations: {
        Row: {
          id: string;
          community_id: string;
          invited_by: string;
          email: string;
          role: string;
          token: string;
          expires_at: string;
          status: 'pending' | 'accepted' | 'expired' | 'revoked';
          created_at: string;
          accepted_at: string | null;
        };
        Insert: {
          id?: string;
          community_id: string;
          invited_by: string;
          email: string;
          role?: string;
          token: string;
          expires_at?: string;
          status?: 'pending' | 'accepted' | 'expired' | 'revoked';
          created_at?: string;
          accepted_at?: string | null;
        };
        Update: {
          id?: string;
          community_id?: string;
          invited_by?: string;
          email?: string;
          role?: string;
          token?: string;
          expires_at?: string;
          status?: 'pending' | 'accepted' | 'expired' | 'revoked';
          created_at?: string;
          accepted_at?: string | null;
        };
      };
      onboarding_questions: {
        Row: {
          id: string;
          community_id: string;
          question_text: string;
          question_type: 'single_choice' | 'multiple_choice' | 'text' | 'tags';
          options: Json | null;
          is_required: boolean;
          order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          community_id: string;
          question_text: string;
          question_type: 'single_choice' | 'multiple_choice' | 'text' | 'tags';
          options?: Json | null;
          is_required?: boolean;
          order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          community_id?: string;
          question_text?: string;
          question_type?: 'single_choice' | 'multiple_choice' | 'text' | 'tags';
          options?: Json | null;
          is_required?: boolean;
          order?: number;
          created_at?: string;
        };
      };
      user_onboarding_answers: {
        Row: {
          id: string;
          user_id: string;
          community_id: string;
          question_id: string;
          answer: Json;
          answered_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          community_id: string;
          question_id: string;
          answer: Json;
          answered_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          community_id?: string;
          question_id?: string;
          answer?: Json;
          answered_at?: string;
        };
      };
      categories: {
        Row: {
          id: string;
          community_id: string;
          name: string;
          description: string | null;
          order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          community_id: string;
          name: string;
          description?: string | null;
          order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          community_id?: string;
          name?: string;
          description?: string | null;
          order?: number;
          created_at?: string;
        };
      };
      posts: {
        Row: {
          id: string;
          community_id: string;
          category_id: string | null;
          author_id: string;
          title: string;
          content: string;
          is_pinned: boolean;
          is_locked: boolean;
          views_count: number;
          replies_count: number;
          last_reply_at: string | null;
          last_reply_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          community_id: string;
          category_id?: string | null;
          author_id: string;
          title: string;
          content: string;
          is_pinned?: boolean;
          is_locked?: boolean;
          views_count?: number;
          replies_count?: number;
          last_reply_at?: string | null;
          last_reply_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          community_id?: string;
          category_id?: string | null;
          author_id?: string;
          title?: string;
          content?: string;
          is_pinned?: boolean;
          is_locked?: boolean;
          views_count?: number;
          replies_count?: number;
          last_reply_at?: string | null;
          last_reply_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      replies: {
        Row: {
          id: string;
          post_id: string;
          author_id: string;
          content: string;
          is_solution: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          post_id: string;
          author_id: string;
          content: string;
          is_solution?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          post_id?: string;
          author_id?: string;
          content?: string;
          is_solution?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      events: {
        Row: {
          id: string;
          community_id: string;
          created_by: string;
          title: string;
          description: string | null;
          location: string | null;
          event_type: 'meetup' | 'webinar' | 'workshop' | 'social';
          start_time: string;
          end_time: string;
          max_attendees: number | null;
          attendees_count: number;
          settings: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          community_id: string;
          created_by: string;
          title: string;
          description?: string | null;
          location?: string | null;
          event_type?: 'meetup' | 'webinar' | 'workshop' | 'social';
          start_time: string;
          end_time: string;
          max_attendees?: number | null;
          attendees_count?: number;
          settings?: Json;
          created_at?: string;
        };
        Update: {
          id?: string;
          community_id?: string;
          created_by?: string;
          title?: string;
          description?: string | null;
          location?: string | null;
          event_type?: 'meetup' | 'webinar' | 'workshop' | 'social';
          start_time?: string;
          end_time?: string;
          max_attendees?: number | null;
          attendees_count?: number;
          settings?: Json;
          created_at?: string;
        };
      };
      event_attendees: {
        Row: {
          id: string;
          event_id: string;
          user_id: string;
          status: 'confirmed' | 'waiting' | 'cancelled';
          registered_at: string;
        };
        Insert: {
          id?: string;
          event_id: string;
          user_id: string;
          status?: 'confirmed' | 'waiting' | 'cancelled';
          registered_at?: string;
        };
        Update: {
          id?: string;
          event_id?: string;
          user_id?: string;
          status?: 'confirmed' | 'waiting' | 'cancelled';
          registered_at?: string;
        };
      };
      polls: {
        Row: {
          id: string;
          community_id: string;
          created_by: string;
          question: string;
          is_multiple_choice: boolean;
          is_anonymous: boolean;
          start_date: string;
          end_date: string | null;
          total_votes: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          community_id: string;
          created_by: string;
          question: string;
          is_multiple_choice?: boolean;
          is_anonymous?: boolean;
          start_date?: string;
          end_date?: string | null;
          total_votes?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          community_id?: string;
          created_by?: string;
          question?: string;
          is_multiple_choice?: boolean;
          is_anonymous?: boolean;
          start_date?: string;
          end_date?: string | null;
          total_votes?: number;
          created_at?: string;
        };
      };
      poll_options: {
        Row: {
          id: string;
          poll_id: string;
          option_text: string;
          votes_count: number;
          order: number;
        };
        Insert: {
          id?: string;
          poll_id: string;
          option_text: string;
          votes_count?: number;
          order?: number;
        };
        Update: {
          id?: string;
          poll_id?: string;
          option_text?: string;
          votes_count?: number;
          order?: number;
        };
      };
      poll_votes: {
        Row: {
          id: string;
          poll_id: string;
          option_id: string;
          user_id: string;
          voted_at: string;
        };
        Insert: {
          id?: string;
          poll_id: string;
          option_id: string;
          user_id: string;
          voted_at?: string;
        };
        Update: {
          id?: string;
          poll_id?: string;
          option_id?: string;
          user_id?: string;
          voted_at?: string;
        };
      };
      media: {
        Row: {
          id: string;
          community_id: string;
          uploaded_by: string;
          file_type: 'image' | 'video' | 'audio' | 'document';
          cloudinary_public_id: string;
          cloudinary_url: string;
          thumbnail_url: string | null;
          width: number | null;
          height: number | null;
          duration: number | null;
          file_size: number | null;
          metadata: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          community_id: string;
          uploaded_by: string;
          file_type: 'image' | 'video' | 'audio' | 'document';
          cloudinary_public_id: string;
          cloudinary_url: string;
          thumbnail_url?: string | null;
          width?: number | null;
          height?: number | null;
          duration?: number | null;
          file_size?: number | null;
          metadata?: Json;
          created_at?: string;
        };
        Update: {
          id?: string;
          community_id?: string;
          uploaded_by?: string;
          file_type?: 'image' | 'video' | 'audio' | 'document';
          cloudinary_public_id?: string;
          cloudinary_url?: string;
          thumbnail_url?: string | null;
          width?: number | null;
          height?: number | null;
          duration?: number | null;
          file_size?: number | null;
          metadata?: Json;
          created_at?: string;
        };
      };
      post_media: {
        Row: {
          id: string;
          post_id: string;
          media_id: string;
          order: number;
        };
        Insert: {
          id?: string;
          post_id: string;
          media_id: string;
          order?: number;
        };
        Update: {
          id?: string;
          post_id?: string;
          media_id?: string;
          order?: number;
        };
      };
      links: {
        Row: {
          id: string;
          url: string;
          title: string | null;
          description: string | null;
          image_url: string | null;
          domain: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          url: string;
          title?: string | null;
          description?: string | null;
          image_url?: string | null;
          domain?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          url?: string;
          title?: string | null;
          description?: string | null;
          image_url?: string | null;
          domain?: string | null;
          created_at?: string;
        };
      };
      post_links: {
        Row: {
          id: string;
          post_id: string;
          link_id: string;
          order: number;
        };
        Insert: {
          id?: string;
          post_id: string;
          link_id: string;
          order?: number;
        };
        Update: {
          id?: string;
          post_id?: string;
          link_id?: string;
          order?: number;
        };
      };
      audit_logs: {
        Row: {
          id: string;
          community_id: string | null;
          user_id: string | null;
          action: string;
          entity_type: string;
          entity_id: string | null;
          old_data: Json | null;
          new_data: Json | null;
          ip_address: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          community_id?: string | null;
          user_id?: string | null;
          action: string;
          entity_type: string;
          entity_id?: string | null;
          old_data?: Json | null;
          new_data?: Json | null;
          ip_address?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          community_id?: string | null;
          user_id?: string | null;
          action?: string;
          entity_type?: string;
          entity_id?: string | null;
          old_data?: Json | null;
          new_data?: Json | null;
          ip_address?: string | null;
          created_at?: string;
        };
      };
    };
  };
}
