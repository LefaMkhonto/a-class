# Environment Variables Configuration

## Required Environment Variables

### Supabase Configuration

```bash
# Supabase Project URL
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co

# Supabase Anonymous Key (safe to expose to client)
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# Database Connection String (for Drizzle)
DATABASE_URL=postgresql://postgres:[password]@[host]:6543/postgres
```

### Application Configuration

```bash
# Application Base URL (used for redirects)
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Email Service (Resend)

```bash
# Resend API Key for sending transactional emails
RESEND_API_KEY=re_your_api_key_here
```

### External APIs (Optional)

```bash
# Google Books API for book-related features
NEXT_PUBLIC_GOOGLE_BOOKS_API=your_google_books_api_key
```

## Removed Variables (No Longer Needed)

The following environment variables from NextAuth are no longer required:

- ~~NEXTAUTH_URL~~ → Use `NEXT_PUBLIC_BASE_URL` instead
- ~~NEXTAUTH_SECRET~~ → Supabase handles auth secrets

## Getting Your Supabase Credentials

1. Go to your [Supabase Dashboard](https://app.supabase.com/)
2. Select your project
3. Go to **Settings** → **API**
4. Copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Go to **Settings** → **Database** → **Connection string**
6. Copy the connection pooler URI → `DATABASE_URL`

## Security Notes

- Never commit `.env.local` to version control
- `NEXT_PUBLIC_*` variables are exposed to the browser
- Keep `DATABASE_URL` and `RESEND_API_KEY` server-side only
