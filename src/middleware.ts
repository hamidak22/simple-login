import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('X-Access-Token')?.value;
  const { pathname } = request.nextUrl;

  const isAuth = !!token;
  const isLoginPage = pathname === '/';

  // Debug logging (you can remove this in production)
  console.log(
    `🔍 Middleware check: ${pathname} | Auth: ${isAuth} | Login page: ${isLoginPage}`
  );

  // 🚫 If not authenticated and not on / → redirect to /
  if (!isAuth && !isLoginPage) {
    console.log(`🔄 Redirecting to login from: ${pathname}`);
    return NextResponse.redirect(new URL('/', request.url));
  }

  // ✅ If authenticated and trying to access / → redirect to home
  if (isAuth && isLoginPage) {
    console.log(`🏠 Redirecting authenticated user to home from login`);
    return NextResponse.redirect(new URL('/', request.url));
  }

  // ✅ Allow the request to continue
  return NextResponse.next();
}

// This config object tells Next.js which routes to run the middleware on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - images (public images)
     * - Any file with an extension (static assets)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|images|.*\\..*).*)',
  ],
};
