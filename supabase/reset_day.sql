-- Reset a whole day: every signed-in player's attempt + leaderboard entry is removed
-- and they get a fresh try. Guests are reset by GLOBAL_RESETS in main.js.
-- Run in the Supabase SQL editor. For a future reset, change the date everywhere and set
-- the cutoff to when the GLOBAL_RESETS deploy went live (later replays are kept).

-- 1) Preview (optional): who will be reset
SELECT user_id, display_name_used, score, submitted_at
FROM public.quiz_attempts
WHERE quiz_date = '2026-12-10' AND submitted_at < '2026-12-10 16:03:00+00'
ORDER BY submitted_at;

-- 2) The reset (all-or-nothing)
BEGIN;

-- Flag the reset so each signed-in player's devices clear their "already played" state
INSERT INTO public.attempt_resets (user_id, quiz_date)
SELECT DISTINCT user_id, DATE '2026-12-10'
FROM public.quiz_attempts
WHERE quiz_date = '2026-12-10' AND submitted_at < '2026-12-10 16:03:00+00' AND user_id IS NOT NULL;

-- Remove the attempts (this is what the daily leaderboard reads)
DELETE FROM public.quiz_attempts
WHERE quiz_date = '2026-12-10' AND submitted_at < '2026-12-10 16:03:00+00';

-- leaderboard_daily: clear it too if it is a real table (skipped if it's a view)
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_schema = 'public' AND table_name = 'leaderboard_daily'
      AND table_type = 'BASE TABLE'
  ) THEN
    DELETE FROM public.leaderboard_daily WHERE quiz_date = '2026-12-10';
  END IF;
END $$;

COMMIT;
