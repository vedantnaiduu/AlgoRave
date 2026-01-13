// Generated Supabase types (can be regenerated with `supabase gen types typescript`)

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          handle: string
          display_name: string | null
          avatar_url: string | null
          bio: string | null
          created_at: string
        }
        Insert: {
          id: string
          handle: string
          display_name?: string | null
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          handle?: string
          display_name?: string | null
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
        }
      }
      tracks: {
        Row: {
          id: string
          user_id: string
          title: string
          code: string
          bpm: number
          tags: string[]
          instruments: string[]
          parent_id: string | null
          visibility: 'public' | 'unlisted' | 'private'
          play_count: number
          like_count: number
          save_count: number
          remix_count: number
          created_at: string
          published_at: string | null
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          code: string
          bpm?: number
          tags?: string[]
          instruments?: string[]
          parent_id?: string | null
          visibility?: 'public' | 'unlisted' | 'private'
          play_count?: number
          like_count?: number
          save_count?: number
          remix_count?: number
          created_at?: string
          published_at?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          code?: string
          bpm?: number
          tags?: string[]
          instruments?: string[]
          parent_id?: string | null
          visibility?: 'public' | 'unlisted' | 'private'
          play_count?: number
          like_count?: number
          save_count?: number
          remix_count?: number
          created_at?: string
          published_at?: string | null
        }
      }
      likes: {
        Row: {
          user_id: string
          track_id: string
          created_at: string
        }
        Insert: {
          user_id: string
          track_id: string
          created_at?: string
        }
        Update: {
          user_id?: string
          track_id?: string
          created_at?: string
        }
      }
      saves: {
        Row: {
          user_id: string
          track_id: string
          created_at: string
        }
        Insert: {
          user_id: string
          track_id: string
          created_at?: string
        }
        Update: {
          user_id?: string
          track_id?: string
          created_at?: string
        }
      }
      comments: {
        Row: {
          id: string
          user_id: string
          track_id: string
          body: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          track_id: string
          body: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          track_id?: string
          body?: string
          created_at?: string
        }
      }
      track_events: {
        Row: {
          id: string
          track_id: string
          user_id: string | null
          event_type: 'play' | 'complete' | 'share' | 'remix_start'
          created_at: string
        }
        Insert: {
          id?: string
          track_id: string
          user_id?: string | null
          event_type: 'play' | 'complete' | 'share' | 'remix_start'
          created_at?: string
        }
        Update: {
          id?: string
          track_id?: string
          user_id?: string | null
          event_type?: 'play' | 'complete' | 'share' | 'remix_start'
          created_at?: string
        }
      }
      challenges: {
        Row: {
          id: string
          prompt: string
          constraints: Json
          starts_at: string
          ends_at: string
          created_at: string
        }
        Insert: {
          id?: string
          prompt: string
          constraints?: Json
          starts_at: string
          ends_at: string
          created_at?: string
        }
        Update: {
          id?: string
          prompt?: string
          constraints?: Json
          starts_at?: string
          ends_at?: string
          created_at?: string
        }
      }
      challenge_entries: {
        Row: {
          challenge_id: string
          track_id: string
          created_at: string
        }
        Insert: {
          challenge_id: string
          track_id: string
          created_at?: string
        }
        Update: {
          challenge_id?: string
          track_id?: string
          created_at?: string
        }
      }
    }
    Views: {
      hot_tracks: {
        Row: {
          id: string
          user_id: string
          title: string
          code: string
          bpm: number
          tags: string[]
          instruments: string[]
          parent_id: string | null
          visibility: string
          play_count: number
          like_count: number
          save_count: number
          remix_count: number
          created_at: string
          published_at: string | null
          handle: string
          display_name: string | null
          avatar_url: string | null
          hot_score: number
        }
      }
      rising_tracks: {
        Row: {
          id: string
          user_id: string
          title: string
          code: string
          bpm: number
          tags: string[]
          instruments: string[]
          parent_id: string | null
          visibility: string
          play_count: number
          like_count: number
          save_count: number
          remix_count: number
          created_at: string
          published_at: string | null
          handle: string
          display_name: string | null
          avatar_url: string | null
          rising_score: number
        }
      }
    }
    Functions: {}
    Enums: {}
  }
}

