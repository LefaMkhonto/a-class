# NextAuth to Supabase Auth Migration Guide

## ✅ Migration Complete

This project has been successfully migrated from NextAuth to Supabase Auth.

## 🔧 What Changed

### Authentication System

- **Before**: NextAuth with credentials provider
- **After**: Supabase Auth (built-in authentication)

### Password Management

- **Before**: Passwords stored in `profiles.password` column (bcrypt hashed)
- **After**: Passwords managed by Supabase Auth (not stored in our database)

### Email Verification

- **Before**: Custom token generation and email sending
- **After**: Supabase handles email verification automatically

### Session Management

- **Before**: NextAuth sessions (JWT or database sessions)
- **After**: Supabase sessions (JWT in httpOnly cookies)

## 📋 Next Steps

### 1. Update Environment Variables

Update your `.env.local` file:

```bash
# Remove these:
# NEXTAUTH_URL=http://localhost:3000
# NEXTAUTH_SECRET=your_secret

# Ensure these are present:
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
DATABASE_URL=postgresql://...
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

See [ENV_SETUP.md](./ENV_SETUP.md) for detailed instructions.

### 2. Run Database Migration

Push the updated schema to your database:

```bash
npx drizzle-kit push
```

This will:

- Remove the `password` column from `profiles` table
- Update `profiles.id` to not auto-generate (it will match `auth.users.id`)

### 3. Set Up Supabase Trigger

Run the SQL migration in your Supabase SQL Editor:

```bash
# The file is located at: migrations/supabase-auth-integration.sql
```

This creates:

- A trigger to auto-create profile rows when users sign up
- Row Level Security (RLS) policies
- Proper permissions

### 4. Configure Supabase Auth

In your Supabase Dashboard:

1. Go to **Authentication** → **URL Configuration**
2. Set **Site URL**: `http://localhost:3000` (or your production URL)
3. Add **Redirect URLs**:

   - `http://localhost:3000/auth/callback`
   - `http://localhost:3000/auth/reset`
   - (Add your production URLs as well)

4. Go to **Authentication** → **Email Templates**
   - Customize the confirmation email (optional)
   - Customize the password reset email (optional)

### 5. Test the Auth Flow

1. **Sign Up**: Test creating a new account

   - Should receive verification email
   - Should create profile automatically via trigger

2. **Email Verification**: Click link in email

   - Should redirect to login page

3. **Sign In**: Test logging in

   - Should work with verified email

4. **Password Reset**: Test "Forgot Password"

   - Should receive reset email
   - Should redirect to new password page

5. **Sign Out**: Test logging out
   - Should clear session and redirect

### 6. Migrate Existing Users (If Any)

If you have existing users with passwords in the old system:

**Option A: Force Password Reset**

1. Create auth.users entries for existing users
2. Trigger password reset emails
3. Users set new passwords via email

**Option B: Manual Migration Script**

1. For each existing user:

   ```typescript
   // Create Supabase auth user
   const { data, error } = await supabaseAdmin.auth.admin.createUser({
     email: user.email,
     password: generateTemporaryPassword(),
     email_confirm: true,
     user_metadata: {
       name: user.name,
       surname: user.surname,
       phone_number: user.phone_number,
     },
   });

   // Update profile.id to match auth.users.id
   await db
     .update(profiles)
     .set({ id: data.user.id })
     .where(eq(profiles.email, user.email));

   // Send password reset email
   await supabaseAdmin.auth.resetPasswordForEmail(user.email);
   ```

## 🗂️ Files Modified/Created

### Created Files

- ✅ `lib/supabase/client.ts` - Browser Supabase client
- ✅ `lib/supabase/server.ts` - Server Supabase client
- ✅ `lib/supabase/middleware.ts` - Session refresh logic
- ✅ `lib/supabase/user.ts` - User helper functions
- ✅ `middleware.ts` - Route protection
- ✅ `app/auth/callback/route.ts` - Auth callback handler
- ✅ `app/auth/reset/route.ts` - Password reset callback
- ✅ `actions/sign-out.ts` - Sign out action
- ✅ `migrations/supabase-auth-integration.sql` - Database migration
- ✅ `ENV_SETUP.md` - Environment variable guide

### Modified Files

- ✅ `actions/sign-up.ts` - Now uses `supabase.auth.signUp()`
- ✅ `actions/login.ts` - Now uses `supabase.auth.signInWithPassword()`
- ✅ `actions/reset.ts` - Now uses `supabase.auth.resetPasswordForEmail()`
- ✅ `actions/new-password.ts` - Now uses `supabase.auth.updateUser()`
- ✅ `components/forms/LoginForm.tsx` - Removed NextAuth `signIn()`
- ✅ `components/forms/SignUpForm.tsx` - Cleaned up
- ✅ `components/forms/Reset-form.tsx` - Cleaned up
- ✅ `components/forms/new-password-form.tsx` - Updated
- ✅ `components/forms/newVerificationForm.tsx` - Simplified
- ✅ `app/page.tsx` - Uses Supabase user helpers
- ✅ `app/login/page.tsx` - Removed getServerSession
- ✅ `app/sign-up/page.tsx` - Removed getServerSession
- ✅ `app/new-password/page.tsx` - Removed getServerSession
- ✅ `app/logout/page.tsx` - Uses new sign out action
- ✅ `src/db/schema.ts` - Updated profiles table
- ✅ `package.json` - Removed next-auth

### Deleted Files

- ❌ `pages/api/auth/[...nextauth].ts` - NextAuth API route
- ❌ `lib/auth.ts` - NextAuth config
- ❌ `lib/tokens.ts` - Custom token generation
- ❌ `data/verification-token.ts` - Token queries
- ❌ `data/password-reset-token.ts` - Token queries
- ❌ `actions/new-verification.ts` - Manual verification
- ❌ `app/api/database/tokens/**` - Token API routes (6 files)
- ❌ `app/api/emails/**` - Custom email routes (3 files)

## 🔒 Security Improvements

1. **No password storage**: Passwords managed by Supabase (industry best practices)
2. **Row Level Security**: Database-level access control
3. **Secure cookies**: httpOnly, secure, sameSite cookies
4. **JWT tokens**: Industry-standard JWT with proper validation
5. **Email verification**: Built-in, reliable email confirmation
6. **Rate limiting**: Supabase has built-in rate limiting

## 📝 Developer Notes

### Getting Current User

```typescript
// Server Component or Server Action
import { getAuthUser, getUserProfile } from "@/lib/supabase/user";

const authUser = await getAuthUser(); // Supabase auth user
const profile = await getUserProfile(); // Your profiles table data
```

### Client Component

```typescript
"use client";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();
const {
  data: { user },
} = await supabase.auth.getUser();
```

### Protected Routes

Routes are protected in `middleware.ts`:

- `/admin/*` - Admin routes
- `/parents/*` - Parent routes
- `/tutoring/*` - Tutor routes

### Checking User Roles

```typescript
const profile = await getUserProfile();
if (profile?.admin) {
  // Admin access
}
if (profile?.tutor) {
  // Tutor access
}
```

## ⚠️ Known Issues to Fix

You may need to update these files that reference old APIs:

- Files using `NEXTAUTH_URL` → Replace with `NEXT_PUBLIC_BASE_URL`
- Files referencing `users` table → Update to `profiles`
- Files with `session` props → Update to use Supabase auth user

## 🆘 Troubleshooting

### "Email not confirmed" error

- User needs to click the verification link in their email
- Check Supabase Dashboard → Authentication → Users to manually verify

### "Invalid credentials" error

- Password is incorrect
- User doesn't exist in auth.users
- Email not verified

### Redirect loops

- Check middleware.ts configuration
- Ensure callback URLs are configured in Supabase
- Check that cookies are being set properly

### Profile not created

- Check the trigger in Supabase SQL Editor
- Verify trigger is enabled
- Check Supabase logs for errors

## 📚 Resources

- [Supabase Auth Docs](https://supabase.com/docs/guides/auth)
- [Next.js App Router with Supabase](https://supabase.com/docs/guides/auth/server-side/nextjs)
- [Drizzle ORM Docs](https://orm.drizzle.team/)
- [Migration Support](https://github.com/supabase/supabase/discussions)
