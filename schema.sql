-- LCCI Online — database schema (PostgreSQL)
-- Safe to run many times.

CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  student_code  TEXT UNIQUE NOT NULL,          -- e.g. LCCI-0001 (used to log in)
  phone         TEXT UNIQUE,                   -- may also be used to log in
  name          TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role          TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
  active        BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_login_at TIMESTAMPTZ
);

-- One row per finished lesson per student
CREATE TABLE IF NOT EXISTS progress (
  user_id      INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id    TEXT NOT NULL,
  quiz_score   INTEGER,
  quiz_total   INTEGER,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, lesson_id)
);

-- How many lessons a student opened per day (for the weekly chart)
CREATE TABLE IF NOT EXISTS activity (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day     DATE NOT NULL DEFAULT CURRENT_DATE,
  views   INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, day)
);

-- Last lesson each student opened (for "continue")
CREATE TABLE IF NOT EXISTS last_lesson (
  user_id   INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  lesson_id TEXT NOT NULL,
  opened_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Self sign-up: new students wait for a teacher to approve them
ALTER TABLE users ADD COLUMN IF NOT EXISTS pending BOOLEAN NOT NULL DEFAULT FALSE;

-- ===== Training center: roles, batches, attendance, KPI, finance =====
ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check;
ALTER TABLE users ADD CONSTRAINT users_role_check
  CHECK (role IN ('student', 'teacher', 'frontdesk', 'academic', 'manager', 'admin'));

CREATE TABLE IF NOT EXISTS batches (
  id               SERIAL PRIMARY KEY,
  name             TEXT NOT NULL,                 -- e.g. LCCI L1 — Batch 1
  level            INTEGER NOT NULL DEFAULT 1,
  teacher_id       INTEGER REFERENCES users(id) ON DELETE SET NULL,
  start_date       DATE,
  schedule         TEXT,                          -- e.g. Mon/Wed/Fri 6–7:30 pm
  room             TEXT,
  monthly_fee      INTEGER NOT NULL DEFAULT 0,    -- ฿ per student per month
  rate_per_session INTEGER NOT NULL DEFAULT 0,    -- ฿ teacher pay per class
  active           BOOLEAN NOT NULL DEFAULT TRUE,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS enrollments (
  batch_id  INTEGER NOT NULL REFERENCES batches(id) ON DELETE CASCADE,
  user_id   INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  joined_on DATE NOT NULL DEFAULT CURRENT_DATE,
  active    BOOLEAN NOT NULL DEFAULT TRUE,
  PRIMARY KEY (batch_id, user_id)
);

CREATE TABLE IF NOT EXISTS class_sessions (
  id                 SERIAL PRIMARY KEY,
  batch_id           INTEGER NOT NULL REFERENCES batches(id) ON DELETE CASCADE,
  teacher_id         INTEGER REFERENCES users(id) ON DELETE SET NULL,
  starts_at          TIMESTAMPTZ NOT NULL,
  duration_min       INTEGER NOT NULL DEFAULT 90,
  topic              TEXT,
  teacher_checkin_at TIMESTAMPTZ,
  qr_secret          TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS class_sessions_batch ON class_sessions (batch_id, starts_at);

CREATE TABLE IF NOT EXISTS attendance (
  session_id INTEGER NOT NULL REFERENCES class_sessions(id) ON DELETE CASCADE,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  checked_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (session_id, user_id)
);

CREATE TABLE IF NOT EXISTS ratings (
  session_id INTEGER NOT NULL REFERENCES class_sessions(id) ON DELETE CASCADE,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  score      INTEGER NOT NULL CHECK (score BETWEEN 1 AND 5),
  comment    TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (session_id, user_id)
);

CREATE TABLE IF NOT EXISTS payments (
  id          SERIAL PRIMARY KEY,
  user_id     INTEGER REFERENCES users(id) ON DELETE SET NULL,
  batch_id    INTEGER REFERENCES batches(id) ON DELETE SET NULL,
  for_month   DATE NOT NULL,                       -- first day of the month paid for
  amount      INTEGER NOT NULL CHECK (amount > 0), -- ฿
  method      TEXT,
  note        TEXT,
  received_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  paid_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS expenses (
  id         SERIAL PRIMARY KEY,
  spent_on   DATE NOT NULL DEFAULT CURRENT_DATE,
  category   TEXT NOT NULL,
  amount     INTEGER NOT NULL CHECK (amount > 0),  -- ฿
  note       TEXT,
  batch_id   INTEGER REFERENCES batches(id) ON DELETE SET NULL,
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS teacher_payouts (
  teacher_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  for_month  DATE NOT NULL,
  sessions   INTEGER NOT NULL,
  amount     INTEGER NOT NULL,                     -- ฿
  paid_by    INTEGER REFERENCES users(id) ON DELETE SET NULL,
  paid_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (teacher_id, for_month)
);

-- ===== PM Training Center: several programs =====
ALTER TABLE users   ADD COLUMN IF NOT EXISTS interest TEXT;                          -- course chosen at sign-up
ALTER TABLE batches ADD COLUMN IF NOT EXISTS course_id TEXT NOT NULL DEFAULT 'lcci'; -- see content/catalog.js

-- ===== Face attendance =====
-- Only a 128-number face descriptor is stored — never a photo.
CREATE TABLE IF NOT EXISTS face_profiles (
  user_id     INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  descriptor  REAL[] NOT NULL,
  samples     INTEGER NOT NULL DEFAULT 1,
  consent_by  TEXT NOT NULL,
  enrolled_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE attendance ADD COLUMN IF NOT EXISTS method TEXT;

-- ===== Study time (heartbeat every 30 s while a student is actively on the site) =====
-- day / hour are Asia/Yangon local time
CREATE TABLE IF NOT EXISTS study_time (
  user_id   INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day       DATE NOT NULL,
  hour      SMALLINT NOT NULL,
  lesson_id TEXT NOT NULL DEFAULT '',
  seconds   INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, day, hour, lesson_id)
);
CREATE INDEX IF NOT EXISTS study_time_day ON study_time (day);
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_seen_at TIMESTAMPTZ;

-- ===== Student IDs: PM001, PM002 … =====
-- Old auto IDs (LCCI-0001) are renumbered once, in sign-up order; the old ID is kept in old_code so it still logs in.
ALTER TABLE users ADD COLUMN IF NOT EXISTS old_code TEXT;
CREATE SEQUENCE IF NOT EXISTS student_no_seq;
DO $$
DECLARE r RECORD; n INT;
BEGIN
  SELECT COALESCE(MAX(substring(student_code FROM '^PM(\d+)$')::int), 0) INTO n FROM users WHERE student_code ~ '^PM\d+$';
  FOR r IN SELECT id FROM users WHERE role = 'student' AND student_code ~ '^LCCI-\d+$' ORDER BY id LOOP
    n := n + 1;
    UPDATE users SET old_code = COALESCE(old_code, student_code), student_code = 'PM' || lpad(n::text, 3, '0') WHERE id = r.id;
  END LOOP;
  IF n > 0 THEN PERFORM setval('student_no_seq', n, true); ELSE PERFORM setval('student_no_seq', 1, false); END IF;
END $$;

-- ===== Vouchers =====
-- Enrollment voucher EN-00001 (one per enrollment), payment receipt RC-00001 (from payments.id)
ALTER TABLE enrollments ADD COLUMN IF NOT EXISTS voucher_no INTEGER;
ALTER TABLE enrollments ADD COLUMN IF NOT EXISTS enrolled_by INTEGER REFERENCES users(id) ON DELETE SET NULL;
ALTER TABLE enrollments ADD COLUMN IF NOT EXISTS enrolled_at TIMESTAMPTZ;
CREATE SEQUENCE IF NOT EXISTS enroll_voucher_seq;
DO $$
DECLARE r RECORD; m INT;
BEGIN
  FOR r IN SELECT batch_id, user_id FROM enrollments WHERE voucher_no IS NULL ORDER BY joined_on, batch_id, user_id LOOP
    UPDATE enrollments SET voucher_no = nextval('enroll_voucher_seq') WHERE batch_id = r.batch_id AND user_id = r.user_id;
  END LOOP;
  SELECT MAX(voucher_no) INTO m FROM enrollments;
  IF m IS NOT NULL THEN PERFORM setval('enroll_voucher_seq', m, true); END IF;
END $$;

-- ===== Lesson videos & lesson edits (staff can revise lessons on the website) =====
CREATE TABLE IF NOT EXISTS lesson_videos (
  id          SERIAL PRIMARY KEY,
  lesson_id   TEXT NOT NULL,
  title       TEXT NOT NULL,
  kind        TEXT NOT NULL CHECK (kind IN ('file', 'youtube')),
  file_name   TEXT,
  orig_name   TEXT,
  mime        TEXT,
  size_bytes  BIGINT,
  youtube_id  TEXT,
  duration_sec INTEGER,
  sort        INTEGER NOT NULL DEFAULT 0,
  uploaded_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS lesson_videos_lesson ON lesson_videos (lesson_id, sort);
CREATE TABLE IF NOT EXISTS lesson_edits (
  lesson_id  TEXT PRIMARY KEY,
  data       JSONB NOT NULL,
  updated_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);


-- Teacher / staff QR check-in (front-desk QR; first scan = in, next scan = out)
CREATE TABLE IF NOT EXISTS staff_checkins (
  id          SERIAL PRIMARY KEY,
  user_id     INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  in_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  out_at      TIMESTAMPTZ,
  in_method   TEXT NOT NULL DEFAULT 'qr',
  out_method  TEXT,
  created_by  INT REFERENCES users(id) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS staff_checkins_user_in ON staff_checkins (user_id, in_at);

-- Google sign-in: an account can be linked to one Google account (Gmail)
ALTER TABLE users ADD COLUMN IF NOT EXISTS email TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS google_sub TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS users_email_uq ON users (lower(email)) WHERE email IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS users_google_sub_uq ON users (google_sub) WHERE google_sub IS NOT NULL;

-- Files attached to a lesson by staff (practice sheets, answer keys). Stored in UPLOAD_DIR/files, not in git.
CREATE TABLE IF NOT EXISTS lesson_files (
  id          SERIAL PRIMARY KEY,
  lesson_id   TEXT NOT NULL,
  title       TEXT NOT NULL,
  descr       TEXT,
  file_name   TEXT NOT NULL,
  orig_name   TEXT NOT NULL,
  size_bytes  BIGINT,
  staff_only  BOOLEAN NOT NULL DEFAULT FALSE,
  uploaded_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS lesson_files_lesson ON lesson_files (lesson_id, id);
