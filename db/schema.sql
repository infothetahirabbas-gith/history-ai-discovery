-- History / AI Discovery: PostgreSQL schema (PRD entities).
-- Apply when DATABASE_URL is configured. Until then the structured content
-- layer in src/lib/data/*.json is the source of truth and /admin/ is read-only.
-- Prisma can be layered over this schema (prisma db pull) when installed.

CREATE TABLE users (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), email TEXT UNIQUE NOT NULL,
  password_hash TEXT, role TEXT NOT NULL DEFAULT 'reader', created_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE authors (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), user_id UUID REFERENCES users(id),
  display_name TEXT NOT NULL, bio TEXT, credentials TEXT);
CREATE TABLE categories (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL, parent_id UUID REFERENCES categories(id), description TEXT);
CREATE TABLE tags (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL);
CREATE TABLE media (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), url TEXT NOT NULL, alt_text TEXT NOT NULL,
  credit TEXT, licence TEXT, width INT, height INT, created_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE periods (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
  span_label TEXT, start_year INT, end_year INT, overview TEXT, geography TEXT, culture TEXT, science_tech TEXT);
CREATE TABLE civilizations (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
  region TEXT, period_label TEXT, start_year INT, end_year INT, summary TEXT, known_for JSONB, key_sites JSONB, legacy TEXT);
CREATE TABLE locations (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
  country TEXT, period_label TEXT, lat DOUBLE PRECISION, lng DOUBLE PRECISION,
  summary TEXT, significance TEXT, civilization_id UUID REFERENCES civilizations(id));
CREATE TABLE people (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
  dates_label TEXT, role TEXT, summary TEXT, legacy TEXT, birth_year INT, death_year INT);
CREATE TABLE events (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL, title TEXT NOT NULL,
  year INT, year_label TEXT, subject TEXT, category TEXT, type TEXT, summary TEXT,
  period_id UUID REFERENCES periods(id), location_id UUID REFERENCES locations(id));
CREATE TABLE wars (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
  dates_label TEXT, start_year INT, end_year INT, category TEXT, sides TEXT, summary TEXT,
  causes JSONB, turning_points JSONB, consequences JSONB, interpretations TEXT);
CREATE TABLE discoveries (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL, title TEXT NOT NULL,
  year_found TEXT, location TEXT, evidence_status TEXT NOT NULL, dek TEXT, summary TEXT,
  significance TEXT, open_questions JSONB);
CREATE TABLE artifacts (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
  discovery_id UUID REFERENCES discoveries(id), dating TEXT, authentication TEXT, holding_institution TEXT);
CREATE TABLE sources (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL, title TEXT NOT NULL,
  creator TEXT, date_label TEXT, origin TEXT, language TEXT, type TEXT, form TEXT, provenance TEXT,
  holding_institution TEXT, access TEXT, copyright TEXT, summary TEXT, related_topics JSONB);
CREATE TABLE claims (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), entity_type TEXT NOT NULL, entity_slug TEXT NOT NULL,
  claim TEXT NOT NULL, evidence_label TEXT NOT NULL CHECK (evidence_label IN
  ('verified','credible_hypothesis','disputed','legend','unsupported_speculation')), note TEXT);
CREATE TABLE articles (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL, title TEXT NOT NULL,
  category TEXT, dek TEXT, era TEXT, region TEXT, read_mins INT, sections JSONB, faqs JSONB,
  key_takeaways JSONB, author_id UUID REFERENCES authors(id),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN
  ('research','source_verification','draft','historical_review','editorial_review','seo_accessibility','approved','published','fact_checking')),
  published_at TIMESTAMPTZ, updated_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE timelines (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL, description TEXT);
CREATE TABLE timeline_events (id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  timeline_id UUID REFERENCES timelines(id), event_id UUID REFERENCES events(id), sort_year INT);
CREATE TABLE maps (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
  period_id UUID REFERENCES periods(id), note TEXT DEFAULT 'Boundaries approximate');
CREATE TABLE relationships (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), from_type TEXT NOT NULL, from_slug TEXT NOT NULL,
  to_type TEXT NOT NULL, to_slug TEXT NOT NULL, relationship TEXT NOT NULL,
  UNIQUE (from_type, from_slug, to_type, to_slug, relationship));
CREATE TABLE article_tags (article_id UUID REFERENCES articles(id), tag_id UUID REFERENCES tags(id),
  PRIMARY KEY (article_id, tag_id));
CREATE TABLE ai_conversations (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), user_id UUID REFERENCES users(id),
  question TEXT NOT NULL, answer TEXT, confidence TEXT, created_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE ai_citations (id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID REFERENCES ai_conversations(id), cited_path TEXT NOT NULL, cited_title TEXT);
CREATE TABLE bookmarks (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), user_id UUID REFERENCES users(id),
  path TEXT NOT NULL, title TEXT, type TEXT, created_at TIMESTAMPTZ DEFAULT now(), UNIQUE (user_id, path));
CREATE TABLE learning_paths (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
  description TEXT, difficulty TEXT, hours TEXT, objectives JSONB, modules JSONB);
CREATE TABLE quizzes (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL, title TEXT NOT NULL, questions JSONB);
CREATE TABLE newsletter_subscribers (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), email TEXT UNIQUE NOT NULL,
  status TEXT DEFAULT 'pending', created_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE audit_logs (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), user_id UUID REFERENCES users(id),
  action TEXT NOT NULL, entity TEXT, detail JSONB, created_at TIMESTAMPTZ DEFAULT now());
CREATE INDEX idx_events_year ON events(year);
CREATE INDEX idx_relationships_from ON relationships(from_type, from_slug);
CREATE INDEX idx_articles_status ON articles(status);
