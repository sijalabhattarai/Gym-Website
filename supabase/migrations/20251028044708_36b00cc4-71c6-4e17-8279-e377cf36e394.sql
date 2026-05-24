-- Clean up faulty trigger and function causing signup failures
DO $$ BEGIN
  -- Drop the problematic trigger that calls handle_new_user()
  IF EXISTS (
    SELECT 1 FROM pg_trigger 
    WHERE tgname = 'on_auth_user_created' 
      AND tgrelid = 'auth.users'::regclass
  ) THEN
    DROP TRIGGER on_auth_user_created ON auth.users;
  END IF;
EXCEPTION WHEN undefined_table THEN NULL; END $$;

-- Drop the legacy function if present (it casts to non-existent type membership_plan)
DROP FUNCTION IF EXISTS public.handle_new_user() CASCADE;

-- Ensure only the correct triggers exist
-- Recreate (idempotently) the good triggers
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger 
    WHERE tgname = 'on_auth_user_created_gym' 
      AND tgrelid = 'auth.users'::regclass
  ) THEN
    CREATE TRIGGER on_auth_user_created_gym
      AFTER INSERT ON auth.users
      FOR EACH ROW
      EXECUTE FUNCTION public.handle_new_gym_user();
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger 
    WHERE tgname = 'on_auth_user_created_profile' 
      AND tgrelid = 'auth.users'::regclass
  ) THEN
    CREATE TRIGGER on_auth_user_created_profile
      AFTER INSERT ON auth.users
      FOR EACH ROW
      EXECUTE FUNCTION public.handle_new_user_profile();
  END IF;
END $$;

-- Add a uniqueness guard on gym_members.user_id to avoid duplicate rows from older triggers
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint 
    WHERE conname = 'gym_members_user_id_key'
  ) THEN
    ALTER TABLE public.gym_members
    ADD CONSTRAINT gym_members_user_id_key UNIQUE (user_id);
  END IF;
END $$;

-- Make handle_new_user_profile robust to username collisions
CREATE OR REPLACE FUNCTION public.handle_new_user_profile()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  base_username text;
  final_username text;
  suffix int := 0;
BEGIN
  base_username := COALESCE(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1));
  final_username := base_username;

  -- Ensure uniqueness by appending numeric suffix if needed
  WHILE EXISTS (SELECT 1 FROM public.user_profiles WHERE username = final_username) LOOP
    suffix := suffix + 1;
    final_username := base_username || suffix::text;
  END LOOP;

  INSERT INTO public.user_profiles (user_id, username, display_name)
  VALUES (new.id, final_username, COALESCE(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1)));
  RETURN new;
END;
$$;