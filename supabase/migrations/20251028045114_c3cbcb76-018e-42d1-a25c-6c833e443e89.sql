-- Ensure new users start with no membership plan and inactive status
CREATE OR REPLACE FUNCTION public.handle_new_gym_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.gym_members (
    user_id, 
    email, 
    full_name, 
    phone, 
    role, 
    membership_plan,
    membership_status
  )
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'phone', ''),
    CASE 
      WHEN NEW.raw_user_meta_data->>'role' IN ('admin', 'trainer', 'member') 
      THEN (NEW.raw_user_meta_data->>'role')::user_role 
      ELSE 'member'::user_role 
    END,
    NULL,                -- no plan on signup
    'inactive'           -- must purchase after login
  );
  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    RAISE LOG 'Error in handle_new_gym_user: %', SQLERRM;
    RETURN NEW;
END;
$$;