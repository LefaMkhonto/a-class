import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // IMPORTANT: Avoid writing any logic between createServerClient and
  // supabase.auth.getUser(). A simple mistake could make it very hard to debug
  // issues with users being randomly logged out.

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Protected routes logic
  const path = request.nextUrl.pathname;

  // Define protected routes
  const adminRoutes = path.startsWith("/admin");
  const tutorRoutes = path.startsWith("/tutoring");
  const parentRoutes =
    path.startsWith("/parents") || path.startsWith("/account-details");
  const applicationTutorRoutes = path.startsWith("/become-tutor");
  const applicationParentsRoutes = path.startsWith("/get-tutor");
  const isProtectedRoute =
    adminRoutes ||
    tutorRoutes ||
    parentRoutes ||
    applicationTutorRoutes ||
    applicationParentsRoutes;

  // Define auth routes (should redirect if already logged in)
  const isAuthRoute =
    path === "/login" || path === "/sign-up" || path === "/new-password";

  if (!user && isProtectedRoute) {
    // Redirect to login if accessing protected route without authentication
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  if (user && isAuthRoute) {
    // Redirect to home if accessing auth routes while logged in
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url);
  }

  // Check role-based access for protected routes
  if (user && isProtectedRoute) {
    try {
      const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
      const res = await fetch(
        `${baseUrl}/api/database/user/getUserByEmail?email=${user.email}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      const data = await res.json();
      const userRole = data.data;

      // Check admin access
      if (adminRoutes && !userRole?.admin) {
        const url = request.nextUrl.clone();
        url.pathname = "/";
        return NextResponse.redirect(url);
      }

      // Check tutor access
      if (tutorRoutes && !userRole?.tutor) {
        const url = request.nextUrl.clone();
        url.pathname = "/";
        return NextResponse.redirect(url);
      }

      // Parent routes are accessible to all logged-in users
      // (no additional role check needed)
    } catch (error) {
      console.error("Error checking user role in middleware:", error);
      // On error, allow the request to proceed
      // The page will handle additional auth checks if needed
    }
  }

  return supabaseResponse;
}
