
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  const roleCookie = request.cookies.get('auth_role');
  const role = roleCookie?.value;

  const mainAppPaths = ['/admin', '/brand', '/influencer'];
  const isAccessingMainApp = mainAppPaths.some(p => pathname.startsWith(p));

  // If user does not have a role and is trying to access a protected page, redirect to home
  if (!role && isAccessingMainApp) {
    return NextResponse.redirect(new URL('/', request.url));
  }
  
  // If user has a role, ensure they are accessing the correct path.
  if (role && isAccessingMainApp) {
    if (!pathname.startsWith(`/${role}`)) {
      // If they are in the wrong section, send them to their correct dashboard.
      return NextResponse.redirect(new URL(`/${role}/dashboard`, request.url));
    }
  }

  // If user has a role and is on the root page, redirect to their dashboard
  if (role && pathname === '/') {
    return NextResponse.redirect(new URL(`/${role}/dashboard`, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
