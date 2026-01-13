-- ALGORAVE Initial Schema
-- Creates all tables for the music platform

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- PROFILES TABLE
-- ============================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  handle TEXT UNIQUE NOT NULL,
  display_name TEXT,
  avatar_url TEXT,
  bio TEXT,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

CREATE INDEX idx_profiles_handle ON profiles(handle);

-- Trigger to create profile on new user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, handle, display_name)
  VALUES (
    NEW.id,
    LOWER(REPLACE(SPLIT_PART(NEW.email, '@', 1), '.', '_')) || '_' || SUBSTR(NEW.id::text, 1, 4),
    COALESCE(NEW.raw_user_meta_data->>'name', SPLIT_PART(NEW.email, '@', 1))
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ============================================
-- TRACKS TABLE
-- ============================================
CREATE TABLE tracks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  code TEXT NOT NULL,
  bpm INTEGER DEFAULT 120,
  tags TEXT[] DEFAULT '{}',
  instruments TEXT[] DEFAULT '{}',
  parent_id UUID REFERENCES tracks(id) ON DELETE SET NULL,
  visibility TEXT DEFAULT 'public' CHECK (visibility IN ('public', 'unlisted', 'private')),
  play_count INTEGER DEFAULT 0,
  like_count INTEGER DEFAULT 0,
  save_count INTEGER DEFAULT 0,
  remix_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  published_at TIMESTAMPTZ
);

CREATE INDEX idx_tracks_user ON tracks(user_id);
CREATE INDEX idx_tracks_published ON tracks(published_at DESC) WHERE visibility = 'public';
CREATE INDEX idx_tracks_parent ON tracks(parent_id);
CREATE INDEX idx_tracks_tags ON tracks USING GIN(tags);

-- ============================================
-- LIKES TABLE
-- ============================================
CREATE TABLE likes (
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  track_id UUID NOT NULL REFERENCES tracks(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  PRIMARY KEY (user_id, track_id)
);

CREATE INDEX idx_likes_track ON likes(track_id);

-- Trigger to update like_count on tracks
CREATE OR REPLACE FUNCTION update_like_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE tracks SET like_count = like_count + 1 WHERE id = NEW.track_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE tracks SET like_count = like_count - 1 WHERE id = OLD.track_id;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_like_change
  AFTER INSERT OR DELETE ON likes
  FOR EACH ROW EXECUTE FUNCTION update_like_count();

-- ============================================
-- SAVES TABLE (Bookmarks)
-- ============================================
CREATE TABLE saves (
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  track_id UUID NOT NULL REFERENCES tracks(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  PRIMARY KEY (user_id, track_id)
);

CREATE INDEX idx_saves_track ON saves(track_id);

-- Trigger to update save_count
CREATE OR REPLACE FUNCTION update_save_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE tracks SET save_count = save_count + 1 WHERE id = NEW.track_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE tracks SET save_count = save_count - 1 WHERE id = OLD.track_id;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_save_change
  AFTER INSERT OR DELETE ON saves
  FOR EACH ROW EXECUTE FUNCTION update_save_count();

-- ============================================
-- COMMENTS TABLE
-- ============================================
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  track_id UUID NOT NULL REFERENCES tracks(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

CREATE INDEX idx_comments_track ON comments(track_id, created_at DESC);

-- ============================================
-- TRACK EVENTS TABLE (Analytics)
-- ============================================
CREATE TABLE track_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  track_id UUID NOT NULL REFERENCES tracks(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  event_type TEXT NOT NULL CHECK (event_type IN ('play', 'complete', 'share', 'remix_start')),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

CREATE INDEX idx_events_track ON track_events(track_id, created_at DESC);
CREATE INDEX idx_events_type ON track_events(event_type, created_at DESC);

-- Trigger to update play_count
CREATE OR REPLACE FUNCTION update_play_count()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.event_type = 'play' THEN
    UPDATE tracks SET play_count = play_count + 1 WHERE id = NEW.track_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_track_event
  AFTER INSERT ON track_events
  FOR EACH ROW EXECUTE FUNCTION update_play_count();

-- ============================================
-- CHALLENGES TABLE
-- ============================================
CREATE TABLE challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  prompt TEXT NOT NULL,
  constraints JSONB DEFAULT '{}',
  starts_at TIMESTAMPTZ NOT NULL,
  ends_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

CREATE INDEX idx_challenges_active ON challenges(starts_at, ends_at);

-- ============================================
-- CHALLENGE ENTRIES TABLE
-- ============================================
CREATE TABLE challenge_entries (
  challenge_id UUID NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
  track_id UUID NOT NULL REFERENCES tracks(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  PRIMARY KEY (challenge_id, track_id)
);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE saves ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE track_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE challenges ENABLE ROW LEVEL SECURITY;
ALTER TABLE challenge_entries ENABLE ROW LEVEL SECURITY;

-- PROFILES POLICIES
CREATE POLICY "Profiles are publicly readable"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- TRACKS POLICIES
CREATE POLICY "Public tracks are readable"
  ON tracks FOR SELECT
  USING (visibility = 'public' OR user_id = auth.uid());

CREATE POLICY "Authenticated users can insert tracks"
  ON tracks FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own tracks"
  ON tracks FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own tracks"
  ON tracks FOR DELETE
  USING (auth.uid() = user_id);

-- LIKES POLICIES
CREATE POLICY "Likes are publicly readable"
  ON likes FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can like"
  ON likes FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can unlike"
  ON likes FOR DELETE
  USING (auth.uid() = user_id);

-- SAVES POLICIES
CREATE POLICY "Users can read own saves"
  ON saves FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Authenticated users can save"
  ON saves FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can unsave"
  ON saves FOR DELETE
  USING (auth.uid() = user_id);

-- COMMENTS POLICIES
CREATE POLICY "Comments are publicly readable"
  ON comments FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can comment"
  ON comments FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own comments"
  ON comments FOR DELETE
  USING (auth.uid() = user_id);

-- TRACK EVENTS POLICIES
CREATE POLICY "Anyone can log events"
  ON track_events FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can read own events"
  ON track_events FOR SELECT
  USING (user_id = auth.uid() OR user_id IS NULL);

-- CHALLENGES POLICIES
CREATE POLICY "Challenges are publicly readable"
  ON challenges FOR SELECT
  USING (true);

-- CHALLENGE ENTRIES POLICIES
CREATE POLICY "Challenge entries are publicly readable"
  ON challenge_entries FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can enter challenges"
  ON challenge_entries FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM tracks WHERE tracks.id = track_id AND tracks.user_id = auth.uid()
  ));

-- ============================================
-- VIEWS FOR FEED QUERIES
-- ============================================

-- Hot tracks view with calculated score
CREATE OR REPLACE VIEW hot_tracks AS
SELECT 
  t.*,
  p.handle,
  p.display_name,
  p.avatar_url,
  (t.like_count + t.save_count * 2 + t.remix_count * 5)::float / 
    POWER(EXTRACT(EPOCH FROM (now() - t.published_at))/3600 + 2, 1.5) AS hot_score
FROM tracks t
JOIN profiles p ON t.user_id = p.id
WHERE t.visibility = 'public' AND t.published_at IS NOT NULL
ORDER BY hot_score DESC;

-- Rising tracks (recent with good engagement)
CREATE OR REPLACE VIEW rising_tracks AS
SELECT 
  t.*,
  p.handle,
  p.display_name,
  p.avatar_url,
  (t.play_count * 10 + t.like_count * 5)::float / 
    POWER(EXTRACT(EPOCH FROM (now() - t.published_at))/3600 + 1, 1.2) AS rising_score
FROM tracks t
JOIN profiles p ON t.user_id = p.id
WHERE 
  t.visibility = 'public' 
  AND t.published_at IS NOT NULL
  AND t.published_at > now() - interval '7 days'
ORDER BY rising_score DESC;

