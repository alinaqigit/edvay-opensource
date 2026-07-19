-- Migration: Add onboarding fields to pupil table
ALTER TABLE public.pupil
ADD COLUMN IF NOT EXISTS name TEXT,
ADD COLUMN IF NOT EXISTS fav_subjects TEXT[],
ADD COLUMN IF NOT EXISTS struggles TEXT[],
ADD COLUMN IF NOT EXISTS learning_style TEXT;
