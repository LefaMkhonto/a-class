# 🚀 Quick Start - Testing Supabase Auth

## Before You Start

Ensure you have:

- ✅ Supabase project created
- ✅ Environment variables set in `.env.local`
- ✅ Database schema pushed (`npx drizzle-kit push`)
- ✅ SQL migration executed in Supabase

## Step-by-Step Testing Guide

### 1. Start Development Server

```bash
npm run dev
```

Visit: http://localhost:3000

---

### 2. Test Sign Up Flow

1. Click "Sign Up" or visit http://localhost:3000/sign-up
2. Fill in the form:
   - Email: `test@example.com`
   - Password: `TestPassword123!`
   - Phone: `0123456789`
   - Name: `Test`
   - Surname: `User`
   - Accept Terms ✓
3. Click "Create an Account"
4. You should see: **"Confirmation email sent"**

**Check Supabase:**

- Go to Supabase Dashboard → Authentication → Users
- You should see the new user with "Waiting for verification" status

**Check Email:**

- Open your email inbox
- Look for verification email from Supabase
- Click "Confirm your email" link

**What Happens:**

- Redirects to `/auth/callback`
- Sets session cookie
- Redirects to home page
- Profile automatically created in `profiles` table via trigger

---

### 3. Test Login Flow

1. Visit http://localhost:3000/login
2. Enter credentials:
   - Email: `test@example.com`
   - Password: `TestPassword123!`
3. Click "Login"
4. Should see "Successful login" and redirect to home

**Verify Session:**

- Open browser DevTools → Application → Cookies
- Look for cookies starting with `sb-`
- These are your Supabase session cookies

---

### 4. Test Protected Routes

Try accessing these routes (should work when logged in):

- http://localhost:3000/parents
- http://localhost:3000/tutoring (if user is a tutor)
- http://localhost:3000/admin (if user is an admin)

**Without Login:**

- Should redirect to `/login`

**With Login:**

- Should display the page

---

### 5. Test Password Reset

1. Visit http://localhost:3000/reset
2. Enter email: `test@example.com`
3. Click "Send reset email"
4. Check email for password reset link
5. Click link → redirects to `/new-password`
6. Enter new password
7. Click "Reset Password"
8. Log in with new password

---

### 6. Test Sign Out

1. Visit http://localhost:3000/logout
2. Should see "Logging out..."
3. Should redirect to `/login`
4. Session cookies should be cleared
5. Try accessing protected routes → should redirect to login

---

## Verify Database Records

### Check Supabase Dashboard

**Authentication → Users**

```
✓ User exists in auth.users
✓ Email confirmed = true (after verification)
✓ User metadata contains name, surname, phone_number
```

**Table Editor → profiles**

```sql
SELECT * FROM profiles WHERE email = 'test@example.com';
```

Should show:

- ✓ id matches auth.users.id (UUID)
- ✓ email, name, surname, phone_number populated
- ✓ first_time = true (for new users)
- ✓ tutor = false, admin = false

---

## Verify Trigger Works

**Create user directly via Supabase:**

1. Dashboard → Authentication → Users → "Add user"
2. Fill in details and add user metadata:
   ```json
   {
     "name": "Direct",
     "surname": "User",
     "phone_number": "0987654321"
   }
   ```
3. Create user

**Check profiles table:**

- Should automatically have a matching profile row
- If not, trigger needs debugging

---

## Test with SQL

```sql
-- Check if profiles match auth users
SELECT
  au.id,
  au.email,
  au.email_confirmed_at,
  p.name,
  p.surname,
  p.first_time
FROM auth.users au
LEFT JOIN public.profiles p ON au.id = p.id;

-- Should show all users with their profile data
```

---

## Common Issues & Solutions

### Issue: "Email not confirmed"

**Solution:** User needs to click verification link. Or manually verify in Supabase Dashboard.

### Issue: "Invalid credentials"

**Solution:**

- Check password is correct
- Verify user exists in auth.users
- Check email is confirmed

### Issue: Profile not created

**Solution:**

- Check trigger exists: `SELECT * FROM pg_trigger WHERE tgname = 'on_auth_user_created';`
- Check trigger function exists: `SELECT * FROM pg_proc WHERE proname = 'handle_new_user';`
- Run SQL migration again if needed

### Issue: Redirect loops

**Solution:**

- Clear browser cookies
- Check middleware.ts configuration
- Verify callback URLs in Supabase settings

### Issue: No session cookie

**Solution:**

- Check NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are correct
- Verify cookies are enabled in browser
- Check browser console for errors

---

## Check Logs

### Browser Console

```
Open DevTools → Console
Look for any errors related to:
- Supabase client initialization
- Auth method calls
- Cookie setting
```

### Supabase Logs

```
Dashboard → Logs → Auth Logs
Shows all authentication events:
- Sign ups
- Sign ins
- Password resets
- Email verifications
```

### Server Logs (Terminal)

```
Watch your terminal where npm run dev is running
Look for errors from server actions
```

---

## Success Criteria ✅

- [ ] Can sign up a new user
- [ ] Receive and click verification email
- [ ] User appears in auth.users
- [ ] Profile automatically created in profiles table
- [ ] Can log in with email/password
- [ ] Session persists across page reloads
- [ ] Protected routes redirect when not logged in
- [ ] Can reset password via email
- [ ] Can sign out successfully
- [ ] Middleware redirects work correctly

---

## Next: Build Your Features! 🎨

With authentication working, you can now:

1. **Access user data in Server Components:**

   ```typescript
   import { getUserProfile } from "@/lib/supabase/user";

   const profile = await getUserProfile();
   if (!profile) redirect("/login");
   ```

2. **Access user data in Client Components:**

   ```typescript
   "use client";
   import { createClient } from "@/lib/supabase/client";

   const supabase = createClient();
   const {
     data: { user },
   } = await supabase.auth.getUser();
   ```

3. **Protect Server Actions:**

   ```typescript
   import { getAuthUser } from "@/lib/supabase/user";

   export async function myAction() {
     const user = await getAuthUser();
     if (!user) return { error: "Unauthorized" };
     // ... your logic
   }
   ```

Happy coding! 🚀
