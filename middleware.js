import { i18nRouter } from 'next-i18n-router';
import i18nConfig from './i18nConfig';
import { auth } from '@/auth';
import { NextResponse } from 'next/server';

export const middleware = async request => {
  // First, handle authentication
  const authResponse = await auth(request);

  // Check if auth returned a redirect URL (e.g., login page for unauthorized users)
  const authRedirectUrl = authResponse.headers.get('Location');
  // If there's a redirect URL, modify the request to redirect to that URL
  if (authRedirectUrl) {
    const redirectResponse = NextResponse.redirect(authRedirectUrl);
    return redirectResponse;
  }

  // If no redirect, proceed with the i18n routing logic
  const i18nResponse = await i18nRouter(request, i18nConfig);
  i18nResponse.headers.delete('x-next-i18n-router-locale');
  i18nResponse.headers.set('X-Frame-Options', 'DENY');
  return i18nResponse;
};

// Apply to all routes except for APIs, static files, and Next.js internal paths
export const config = {
  matcher: '/((?!api|static|.*\\..*|_next).*)'
};
