/*
# Portfolio Schema

Creates all tables for a personal portfolio website with admin management capabilities.

## Tables

### hero - Landing section content
### about - About page content with stats and journey timeline
### projects - Portfolio projects with detail info and featured flag
### skills - Skills grouped by category
### education - Academic history with coursework and achievements
### certifications - Professional certifications
### contact_info - Social links and contact details
### admin_settings - Admin password for the admin panel

## Security
All tables use `TO anon, authenticated` policies (single-tenant, no user auth).
*/

-- ==================== HERO ====================
CREATE TABLE IF NOT EXISTS hero (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT 'Your Name',
  title text NOT NULL DEFAULT 'Developer & Designer',
  bio text NOT NULL DEFAULT 'Write your bio here.',
  image_url text,
  cv_url text,
  updated_at timestamptz DEFAULT now()
);
ALTER TABLE hero ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_select_hero" ON hero;
CREATE POLICY "anon_select_hero" ON hero FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_hero" ON hero;
CREATE POLICY "anon_insert_hero" ON hero FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_hero" ON hero;
CREATE POLICY "anon_update_hero" ON hero FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_hero" ON hero;
CREATE POLICY "anon_delete_hero" ON hero FOR DELETE TO anon, authenticated USING (true);

-- ==================== ABOUT ====================
CREATE TABLE IF NOT EXISTS about (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  headline text NOT NULL DEFAULT 'Building Digital Experiences.',
  bio text NOT NULL DEFAULT 'Write your about bio here.',
  years_exp int NOT NULL DEFAULT 0,
  projects_count int NOT NULL DEFAULT 0,
  awards_count int NOT NULL DEFAULT 0,
  clients_count int NOT NULL DEFAULT 0,
  philosophy_quote text,
  journey jsonb NOT NULL DEFAULT '[]'::jsonb,
  updated_at timestamptz DEFAULT now()
);
ALTER TABLE about ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_select_about" ON about;
CREATE POLICY "anon_select_about" ON about FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_about" ON about;
CREATE POLICY "anon_insert_about" ON about FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_about" ON about;
CREATE POLICY "anon_update_about" ON about FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_about" ON about;
CREATE POLICY "anon_delete_about" ON about FOR DELETE TO anon, authenticated USING (true);

-- ==================== PROJECTS ====================
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  short_description text NOT NULL,
  full_description text,
  tech_stack text[] NOT NULL DEFAULT '{}',
  live_url text,
  github_url text,
  image_url text,
  screenshots text[] DEFAULT '{}',
  role text,
  results jsonb DEFAULT '[]'::jsonb,
  is_featured boolean NOT NULL DEFAULT false,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_select_projects" ON projects;
CREATE POLICY "anon_select_projects" ON projects FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_projects" ON projects;
CREATE POLICY "anon_insert_projects" ON projects FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_projects" ON projects;
CREATE POLICY "anon_update_projects" ON projects FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_projects" ON projects;
CREATE POLICY "anon_delete_projects" ON projects FOR DELETE TO anon, authenticated USING (true);

-- ==================== SKILLS ====================
CREATE TABLE IF NOT EXISTS skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL DEFAULT 'General',
  proficiency int DEFAULT 80,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_select_skills" ON skills;
CREATE POLICY "anon_select_skills" ON skills FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_skills" ON skills;
CREATE POLICY "anon_insert_skills" ON skills FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_skills" ON skills;
CREATE POLICY "anon_update_skills" ON skills FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_skills" ON skills;
CREATE POLICY "anon_delete_skills" ON skills FOR DELETE TO anon, authenticated USING (true);

-- ==================== EDUCATION ====================
CREATE TABLE IF NOT EXISTS education (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  institution text NOT NULL,
  degree text NOT NULL,
  period text NOT NULL,
  image_url text,
  badge text,
  coursework text[] DEFAULT '{}',
  achievements jsonb DEFAULT '[]'::jsonb,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE education ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_select_education" ON education;
CREATE POLICY "anon_select_education" ON education FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_education" ON education;
CREATE POLICY "anon_insert_education" ON education FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_education" ON education;
CREATE POLICY "anon_update_education" ON education FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_education" ON education;
CREATE POLICY "anon_delete_education" ON education FOR DELETE TO anon, authenticated USING (true);

-- ==================== CERTIFICATIONS ====================
CREATE TABLE IF NOT EXISTS certifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  issuer text NOT NULL,
  issued_date text,
  description text,
  verify_url text,
  image_url text,
  icon text DEFAULT 'award',
  is_featured boolean NOT NULL DEFAULT false,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE certifications ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_select_certifications" ON certifications;
CREATE POLICY "anon_select_certifications" ON certifications FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_certifications" ON certifications;
CREATE POLICY "anon_insert_certifications" ON certifications FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_certifications" ON certifications;
CREATE POLICY "anon_update_certifications" ON certifications FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_certifications" ON certifications;
CREATE POLICY "anon_delete_certifications" ON certifications FOR DELETE TO anon, authenticated USING (true);

-- ==================== CONTACT INFO ====================
CREATE TABLE IF NOT EXISTS contact_info (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL DEFAULT '',
  linkedin_url text,
  github_url text,
  twitter_url text,
  location text,
  updated_at timestamptz DEFAULT now()
);
ALTER TABLE contact_info ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_select_contact_info" ON contact_info;
CREATE POLICY "anon_select_contact_info" ON contact_info FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_contact_info" ON contact_info;
CREATE POLICY "anon_insert_contact_info" ON contact_info FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_contact_info" ON contact_info;
CREATE POLICY "anon_update_contact_info" ON contact_info FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_contact_info" ON contact_info;
CREATE POLICY "anon_delete_contact_info" ON contact_info FOR DELETE TO anon, authenticated USING (true);

-- ==================== ADMIN SETTINGS ====================
CREATE TABLE IF NOT EXISTS admin_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_password text NOT NULL DEFAULT 'admin123',
  updated_at timestamptz DEFAULT now()
);
ALTER TABLE admin_settings ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_select_admin_settings" ON admin_settings;
CREATE POLICY "anon_select_admin_settings" ON admin_settings FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_update_admin_settings" ON admin_settings;
CREATE POLICY "anon_update_admin_settings" ON admin_settings FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

-- ==================== SEED DATA ====================
INSERT INTO hero (name, title, bio, image_url) VALUES (
  'Your Name',
  'Developer & Designer',
  'I am a passionate developer and designer who loves building beautiful, functional digital experiences. I specialize in creating modern web applications with clean code and thoughtful design.',
  'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800'
) ON CONFLICT DO NOTHING;

INSERT INTO about (headline, bio, years_exp, projects_count, awards_count, clients_count, philosophy_quote, journey) VALUES (
  'Building Digital Experiences.',
  'I am a passionate developer and designer focused on crafting elegant solutions to complex problems. My journey spans across design systems, web development, and user experience.',
  3, 20, 5, 10,
  '"The best design is invisible — it facilitates a seamless dialogue between a user and a product."',
  '[
    {"period": "2022 — Present", "title": "Full Stack Developer", "company": "Tech Company", "location": "Your City", "description": "Building scalable web applications and leading frontend development initiatives."},
    {"period": "2020 — 2022", "title": "Frontend Developer", "company": "Startup Name", "location": "Your City", "description": "Designed and developed responsive user interfaces and component libraries."}
  ]'::jsonb
) ON CONFLICT DO NOTHING;

INSERT INTO contact_info (email, linkedin_url, github_url, twitter_url, location) VALUES (
  'your@email.com', 'https://linkedin.com', 'https://github.com', 'https://twitter.com', 'Your City'
) ON CONFLICT DO NOTHING;

INSERT INTO admin_settings (admin_password) VALUES ('admin123') ON CONFLICT DO NOTHING;

INSERT INTO projects (title, short_description, full_description, tech_stack, image_url, role, is_featured, sort_order) VALUES
(
  'Portfolio Website',
  'A modern, full-stack portfolio website with an admin panel for content management.',
  'This portfolio was built with React, Tailwind CSS, and Supabase. It features a clean design, smooth animations, and a powerful admin panel to manage all content without touching code.',
  ARRAY['React', 'Tailwind CSS', 'Supabase'],
  'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
  'Full Stack Developer', true, 0
),
(
  'E-Commerce App',
  'A scalable e-commerce platform with product management and payment integration.',
  'Built a complete e-commerce solution with cart, checkout, and order management. Integrated with Stripe for payments and built a custom admin dashboard.',
  ARRAY['Next.js', 'Node.js', 'PostgreSQL'],
  'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
  'Lead Developer', true, 1
),
(
  'Task Management Tool',
  'A collaborative task management application with real-time updates.',
  'Developed a Kanban-style project management tool with drag-and-drop, real-time collaboration, and team management features.',
  ARRAY['React', 'Firebase', 'TypeScript'],
  'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
  'Frontend Developer', true, 2
)
ON CONFLICT DO NOTHING;

INSERT INTO skills (name, category, proficiency, sort_order) VALUES
('React', 'Frontend', 90, 0),
('JavaScript', 'Frontend', 88, 1),
('HTML & CSS', 'Frontend', 95, 2),
('Tailwind CSS', 'Frontend', 85, 3),
('Node.js', 'Backend', 80, 4),
('Python', 'Backend', 75, 5),
('PostgreSQL', 'Backend', 78, 6),
('Git & GitHub', 'Tools', 90, 7),
('Figma', 'Tools', 70, 8),
('Docker', 'Tools', 65, 9)
ON CONFLICT DO NOTHING;

INSERT INTO education (institution, degree, period, badge, coursework, achievements, sort_order) VALUES
(
  'Your University',
  'B.S. Computer Science',
  '2018 — 2022',
  'Honors',
  ARRAY['Data Structures', 'Algorithms', 'Web Development', 'Database Systems'],
  '[{"text": "Graduated with Distinction"}, {"text": "Lead Developer in Final Year Project"}, {"text": "Deans List All Semesters"}]'::jsonb,
  0
)
ON CONFLICT DO NOTHING;

INSERT INTO certifications (title, issuer, issued_date, description, icon, is_featured, sort_order) VALUES
('Full Stack Web Development', 'Coursera / Meta', 'Dec 2022', 'Comprehensive specialization covering React, Node.js, and database management.', 'code', true, 0),
('AWS Certified Developer', 'Amazon Web Services', 'Oct 2023', 'Expertise in designing and deploying scalable applications on AWS.', 'cloud', false, 1),
('Google UX Design', 'Google', 'Jan 2023', 'Professional UX design certification covering research, wireframing, and prototyping.', 'palette', false, 2)
ON CONFLICT DO NOTHING;
