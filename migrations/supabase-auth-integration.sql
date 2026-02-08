-- =====================================================
-- Supabase Auth Integration for A-Class Platform
-- =====================================================
-- This migration prepares the database for Supabase Auth
-- by updating the profiles table and creating triggers

-- Step 1: Remove password column from profiles (handled by Supabase Auth)
-- Note: Run this only after migrating all users to Supabase Auth
ALTER TABLE profiles DROP COLUMN IF EXISTS password;

-- Step 2: Ensure profiles.id doesn't auto-generate (it should match auth.users.id)
-- Note: You may need to recreate the table or modify the default
-- Drizzle will handle this when you push the updated schema

-- Step 3: Create a trigger to automatically create profile when user signs up
-- This ensures every auth.users row has a corresponding profiles row

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (
    id,
    email,
    name,
    surname,
    phone_number,
    first_time,
    created_at,
    updated_at
  )
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'name',
    NEW.raw_user_meta_data->>'surname',
    (NEW.raw_user_meta_data->>'phone_number')::integer,
    true,
    NOW(),
    NOW()
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create the trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Step 4: Enable Row Level Security (RLS) on profiles table
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Step 5: Create RLS policies for profiles table

-- Allow users to read their own profile
CREATE POLICY "Users can view own profile"
  ON profiles
  FOR SELECT
  USING (auth.uid() = id);

-- Allow users to update their own profile
CREATE POLICY "Users can update own profile"
  ON profiles
  FOR UPDATE
  USING (auth.uid() = id);

-- Allow admins to view all profiles
CREATE POLICY "Admins can view all profiles"
  ON profiles
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND admin = true
    )
  );

-- Allow service role to insert (for the trigger)
CREATE POLICY "Service role can insert profiles"
  ON profiles
  FOR INSERT
  WITH CHECK (true);

-- Step 6: Grant necessary permissions
GRANT USAGE ON SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO postgres, anon, authenticated, service_role;

-- =====================================================
-- NOTES FOR MIGRATION
-- =====================================================
-- 1. Before running this migration, ensure all users have been migrated to Supabase Auth
-- 2. The trigger will automatically create profile rows for new signups
-- 3. You may need to manually create profiles for existing auth.users if any
-- 4. Test the trigger by creating a test user through Supabase Auth
-- 5. Adjust RLS policies based on your specific access requirements
