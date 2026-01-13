import { supabase } from './supabase';
import { enhancePromptWithAI, isOpenAIConfigured } from './claude';
import { generateSophisticatedPattern } from './patternGenerator';
import type { GenerationOutput, Track, Profile, Comment } from '../types';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://vrraxaeefmidefscdoiu.supabase.co';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZycmF4YWVlZm1pZGVmc2Nkb2l1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjcwNTgwMjgsImV4cCI6MjA4MjYzNDAyOH0.juI-Bs99lMGyvPrkiOYeBzYxGShgtXPrPI9m9wKCV8g';

// ============================================
// GENERATION API
// ============================================

export async function generateTrack(prompt: string, challengeId?: string): Promise<GenerationOutput> {
  // Try Claude AI enhancement first for festival-ready beats
  if (isOpenAIConfigured()) {
    try {
      console.log('🎵 Enhancing prompt with Claude (DJ Dave Mode)...');
      const enhanced = await enhancePromptWithAI(prompt);
      return {
        title: enhanced.title,
        bpm: enhanced.bpm,
        tags: enhanced.tags,
        code: enhanced.code,
        instruments: extractInstruments(enhanced.code),
      };
    } catch (error) {
      console.warn('Claude enhancement failed, falling back to sophisticated local generation:', error);
    }
  }
  
  // Use sophisticated local generation with proper music theory
  console.log('🎶 Using sophisticated local pattern generation...');
  const pattern = generateSophisticatedPattern(prompt);
  
  return {
    title: pattern.title,
    bpm: pattern.bpm,
    tags: pattern.tags,
    code: pattern.code,
    instruments: pattern.instruments,
  };
}

// Extract instruments from generated code
function extractInstruments(code: string): string[] {
  const instruments: string[] = [];
  if (code.includes('s("bd') || code.includes("s('bd")) instruments.push('bd');
  if (code.includes('s("sd') || code.includes("s('sd")) instruments.push('sd');
  if (code.includes('s("hh') || code.includes("s('hh")) instruments.push('hh');
  if (code.includes('s("cp') || code.includes("s('cp")) instruments.push('cp');
  if (code.includes('s("oh') || code.includes("s('oh")) instruments.push('oh');
  if (code.includes('.sound("sawtooth') || code.includes(".sound('sawtooth")) instruments.push('sawtooth');
  if (code.includes('.sound("sine') || code.includes(".sound('sine")) instruments.push('sine');
  if (code.includes('.sound("square') || code.includes(".sound('square")) instruments.push('square');
  if (code.includes('.sound("triangle') || code.includes(".sound('triangle")) instruments.push('triangle');
  if (code.includes('.sound("piano') || code.includes(".sound('piano")) instruments.push('piano');
  return instruments.length > 0 ? instruments : ['synth'];
}

export async function mutateTrack(code: string, mutation: string): Promise<{ code: string; changes: string[] }> {
  // Map legacy mutation names to new sophisticated mutations
  const mutationMap: Record<string, 'harder' | 'softer' | 'faster' | 'slower' | 'busier' | 'sparser' | 'darker' | 'brighter' | 'glitchy'> = {
    harder_kick: 'harder',
    add_swing: 'busier',
    busier_hats: 'busier',
    more_reverb: 'softer',
    halftime: 'slower',
    breakdown: 'softer',
    glitchy: 'glitchy',
    darker: 'darker',
    brighter: 'brighter',
    faster: 'faster',
    slower: 'slower',
    harder: 'harder',
    softer: 'softer',
    busier: 'busier',
    sparser: 'sparser',
  };

  const sophisticatedMutation = mutationMap[mutation];
  
  if (sophisticatedMutation) {
    return sophisticatedMutate(code, sophisticatedMutation);
  }

  // Fallback for unknown mutations
  return { code, changes: [`Applied ${mutation} mutation`] };
}

// ============================================
// TRACKS API
// ============================================

export async function publishTrack(data: {
  title: string;
  code: string;
  bpm: number;
  tags: string[];
  instruments: string[];
  parentId?: string;
  visibility?: 'public' | 'unlisted' | 'private';
}): Promise<Track> {
  const { data: user } = await supabase.auth.getUser();
  if (!user.user) throw new Error('Must be logged in to publish');

  const { data: track, error } = await supabase
    .from('tracks')
    .insert({
      user_id: user.user.id,
      title: data.title,
      code: data.code,
      bpm: data.bpm,
      tags: data.tags,
      instruments: data.instruments,
      parent_id: data.parentId || null,
      visibility: data.visibility || 'public',
      published_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) throw error;
  return track as Track;
}

export async function getTrack(id: string): Promise<Track & { profile: Profile; parent?: Track }> {
  const { data, error } = await supabase
    .from('tracks')
    .select(`
      *,
      profile:profiles(*),
      parent:tracks!parent_id(
        id,
        title,
        user_id,
        profile:profiles(handle, display_name)
      )
    `)
    .eq('id', id)
    .single();

  if (error) throw error;
  return data as Track & { profile: Profile; parent?: Track };
}

export async function getHotTracks(limit = 20, offset = 0): Promise<Track[]> {
  const { data, error } = await supabase
    .from('hot_tracks')
    .select('*')
    .range(offset, offset + limit - 1);

  if (error) throw error;
  return data as Track[];
}

export async function getRisingTracks(limit = 20, offset = 0): Promise<Track[]> {
  const { data, error } = await supabase
    .from('rising_tracks')
    .select('*')
    .range(offset, offset + limit - 1);

  if (error) throw error;
  return data as Track[];
}

export async function getNewTracks(limit = 20, offset = 0): Promise<Track[]> {
  const { data, error } = await supabase
    .from('tracks')
    .select(`
      *,
      profile:profiles(handle, display_name, avatar_url)
    `)
    .eq('visibility', 'public')
    .not('published_at', 'is', null)
    .order('published_at', { ascending: false })
    .range(offset, offset + limit - 1);

  if (error) throw error;
  return data as Track[];
}

export async function getUserTracks(userId: string): Promise<Track[]> {
  const { data, error } = await supabase
    .from('tracks')
    .select('*')
    .eq('user_id', userId)
    .eq('visibility', 'public')
    .not('published_at', 'is', null)
    .order('published_at', { ascending: false });

  if (error) throw error;
  return data as Track[];
}

export async function getTrackRemixes(trackId: string): Promise<Track[]> {
  const { data, error } = await supabase
    .from('tracks')
    .select(`
      *,
      profile:profiles(handle, display_name, avatar_url)
    `)
    .eq('parent_id', trackId)
    .eq('visibility', 'public')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Track[];
}

// ============================================
// SOCIAL API
// ============================================

export async function likeTrack(trackId: string): Promise<void> {
  const { data: user } = await supabase.auth.getUser();
  if (!user.user) throw new Error('Must be logged in');

  const { error } = await supabase
    .from('likes')
    .insert({ user_id: user.user.id, track_id: trackId });

  if (error && error.code !== '23505') throw error; // Ignore duplicate
}

export async function unlikeTrack(trackId: string): Promise<void> {
  const { data: user } = await supabase.auth.getUser();
  if (!user.user) throw new Error('Must be logged in');

  const { error } = await supabase
    .from('likes')
    .delete()
    .eq('user_id', user.user.id)
    .eq('track_id', trackId);

  if (error) throw error;
}

export async function hasUserLiked(trackId: string): Promise<boolean> {
  const { data: user } = await supabase.auth.getUser();
  if (!user.user) return false;

  const { data } = await supabase
    .from('likes')
    .select('user_id')
    .eq('user_id', user.user.id)
    .eq('track_id', trackId)
    .single();

  return !!data;
}

export async function saveTrack(trackId: string): Promise<void> {
  const { data: user } = await supabase.auth.getUser();
  if (!user.user) throw new Error('Must be logged in');

  const { error } = await supabase
    .from('saves')
    .insert({ user_id: user.user.id, track_id: trackId });

  if (error && error.code !== '23505') throw error;
}

export async function unsaveTrack(trackId: string): Promise<void> {
  const { data: user } = await supabase.auth.getUser();
  if (!user.user) throw new Error('Must be logged in');

  const { error } = await supabase
    .from('saves')
    .delete()
    .eq('user_id', user.user.id)
    .eq('track_id', trackId);

  if (error) throw error;
}

// ============================================
// COMMENTS API
// ============================================

export async function getComments(trackId: string): Promise<(Comment & { profile: Profile })[]> {
  const { data, error } = await supabase
    .from('comments')
    .select(`
      *,
      profile:profiles(*)
    `)
    .eq('track_id', trackId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as (Comment & { profile: Profile })[];
}

export async function addComment(trackId: string, body: string): Promise<Comment> {
  const { data: user } = await supabase.auth.getUser();
  if (!user.user) throw new Error('Must be logged in');

  const { data, error } = await supabase
    .from('comments')
    .insert({
      user_id: user.user.id,
      track_id: trackId,
      body,
    })
    .select()
    .single();

  if (error) throw error;
  return data as Comment;
}

export async function deleteComment(commentId: string): Promise<void> {
  const { error } = await supabase
    .from('comments')
    .delete()
    .eq('id', commentId);

  if (error) throw error;
}

// ============================================
// EVENTS API
// ============================================

export async function logTrackEvent(
  trackId: string,
  eventType: 'play' | 'complete' | 'share' | 'remix_start'
): Promise<void> {
  const { data: user } = await supabase.auth.getUser();

  await supabase
    .from('track_events')
    .insert({
      track_id: trackId,
      user_id: user.user?.id || null,
      event_type: eventType,
    });
}

// ============================================
// PROFILES API
// ============================================

export async function getProfile(handle: string): Promise<Profile> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('handle', handle)
    .single();

  if (error) throw error;
  return data as Profile;
}

export async function updateProfile(updates: Partial<Profile>): Promise<Profile> {
  const { data: user } = await supabase.auth.getUser();
  if (!user.user) throw new Error('Must be logged in');

  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', user.user.id)
    .select()
    .single();

  if (error) throw error;
  return data as Profile;
}

