import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

const AUTH_PATH = '/signin';

const PUBLIC_PATHS = [
  '/',
  '/auth',
  '/signin',
  '/signup',
  '/about',
  '/pricing',
  '/careers',
  '/contact',
  '/b2b',
  '/land',
  '/email-confirmation',
  '/waitlist',
  '/api/waitlist',
  '/api/b2b',
  '/api/careers/apply',
] as const;

function isPublicPath(pathname: string): boolean {
  return PUBLIC_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  );
}

function copyCookies(source: NextResponse, destination: NextResponse): void {
  source.cookies.getAll().forEach((cookie) => {
    destination.cookies.set(cookie);
  });
}

function redirectWithCookies(
  request: NextRequest,
  sourceResponse: NextResponse,
  pathname: string
): NextResponse {
  const url = request.nextUrl.clone();
  url.pathname = pathname;

  const redirectResponse = NextResponse.redirect(url);
  copyCookies(sourceResponse, redirectResponse);

  return redirectResponse;
}

export async function proxy(request: NextRequest) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const { pathname } = request.nextUrl;

  if (!supabaseUrl || !supabaseKey) {
    console.error('Supabase environment variables are not configured.');

    if (pathname.startsWith('/api/')) {
      return NextResponse.json(
        { error: 'Authentication service is not configured.' },
        { status: 503 }
      );
    }

    if (!isPublicPath(pathname)) {
      return new NextResponse('Authentication service is unavailable.', {
        status: 503,
      });
    }

    return NextResponse.next();
  }

  let supabaseResponse = NextResponse.next({
    request,
  });

  try {
    const supabase = createServerClient(supabaseUrl, supabaseKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },

        setAll(
          cookiesToSet: {
            name: string;
            value: string;
            options: CookieOptions;
          }[]
        ) {
          // Make refreshed cookies available to downstream Server Components.
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          supabaseResponse = NextResponse.next({
            request,
          });

          // Make refreshed cookies available to the browser.
          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options);
          });
        },
      },
    });

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error) {
      console.error('Supabase authentication error:', error.message);
    }

    if (!user && !isPublicPath(pathname)) {
      if (pathname.startsWith('/api/')) {
        const unauthorizedResponse = NextResponse.json(
          { error: 'Unauthorized.' },
          { status: 401 }
        );

        copyCookies(supabaseResponse, unauthorizedResponse);
        return unauthorizedResponse;
      }

      const url = request.nextUrl.clone();
      url.pathname = AUTH_PATH;

      // Optional: return users to their original page after signing in.
      url.searchParams.set(
        'next',
        `${request.nextUrl.pathname}${request.nextUrl.search}`
      );

      const redirectResponse = NextResponse.redirect(url);
      copyCookies(supabaseResponse, redirectResponse);

      return redirectResponse;
    }

    if (user && pathname === AUTH_PATH) {
      return redirectWithCookies(request, supabaseResponse, '/chat');
    }

    return supabaseResponse;
  } catch (error) {
    console.error('Proxy authentication error:', error);

    if (pathname.startsWith('/api/')) {
      return NextResponse.json(
        { error: 'Authentication service unavailable.' },
        { status: 503 }
      );
    }

    if (!isPublicPath(pathname)) {
      return new NextResponse('Authentication service unavailable.', {
        status: 503,
      });
    }

    return supabaseResponse;
  }
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|images|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};