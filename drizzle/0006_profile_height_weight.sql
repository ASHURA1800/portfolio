-- Adds editable height and weight to the single-row profile table.
-- The /details profile card shows HT/WT from these columns and falls back to
-- 5'11" / 67 kg when they are empty. IF NOT EXISTS keeps the file safe to
-- re-run: the columns were already added by hand on 2026-12-27.
ALTER TABLE "profile" ADD COLUMN IF NOT EXISTS "height" text DEFAULT '' NOT NULL;
--> statement-breakpoint
ALTER TABLE "profile" ADD COLUMN IF NOT EXISTS "weight" text DEFAULT '' NOT NULL;