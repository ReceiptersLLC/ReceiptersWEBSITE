import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { REGION_COOKIE, REGION_HEADER, isRegion, regionFromCountry } from '@/lib/region'

const STATEPROOF_HOST = 'getstateproof.com'
const STATEPROOF_HOSTS = ['getstateproof.com', 'www.getstateproof.com']
/** Pages of the StateProof site besides the landing page. */
const STATEPROOF_PAGES = ['/about', '/privacy-notice', '/terms-of-service', '/cookies']
/** Other StateProof domains that send visitors to getstateproof.com. */
const STATEPROOF_REDIRECT_HOSTS = ['stateproof.app', 'www.stateproof.app']

/** Sites whose pages may send data to our APIs. */
const OWN_HOSTS = ['receipters.com', 'www.receipters.com', ...STATEPROOF_HOSTS, 'localhost', '127.0.0.1']

/**
 * Cross-site request forgery guard for our APIs: a browser sends Sec-Fetch-Site and Origin with
 * every POST, so a form or script on another website can't make a signed-in visitor's browser
 * change anything here. Requests from tools without those headers (curl, server-to-server) carry
 * no visitor cookies and pass. NextAuth (/api/auth/*) has its own CSRF token and OAuth callbacks.
 */
function isCrossSiteWrite(request: NextRequest, host: string) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(request.method)) return false
  if (request.nextUrl.pathname.startsWith('/api/auth/') && !/^\/api\/auth\/(login|logout|signup)$/.test(request.nextUrl.pathname)) return false
  if (request.headers.get('sec-fetch-site') === 'cross-site') return true
  const origin = request.headers.get('origin')
  if (!origin) return false
  try {
    const from = new URL(origin).hostname.toLowerCase()
    return from !== host && !OWN_HOSTS.includes(from)
  } catch {
    return true
  }
}

/**
 * Content Security Policy with a fresh nonce for every page. Next.js reads the nonce from the
 * request's CSP header and adds it to its own scripts, so no inline script without the nonce
 * can run ('strict-dynamic' lets those scripts load the page's other chunks).
 */
// The WhatsApp chat button on receipters.com (components/WhatsAppWidget.tsx), loaded only with consent.
const CHAT_WIDGET = 'https://d2mpatx37cqexb.cloudfront.net'

// Google Firebase runs sign-in and account creation on receipters.com (context/AuthContext.tsx):
// the Auth and Firestore APIs, and the sign-in window for Google and Facebook, which Firebase
// opens from the project's auth domain in a hidden frame.
const FIREBASE_AUTH_DOMAIN = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
const FIREBASE_CONNECT = [
  'https://identitytoolkit.googleapis.com',
  'https://securetoken.googleapis.com',
  'https://firestore.googleapis.com',
  'https://www.googleapis.com',
]
// Products with their own owner console are shown inside the receipters.com console (app/console/[product]).
const CONSOLE_FRAMES = ['https://www.bodapos.com', 'https://plus-owner.chomapos.com']
// FursaPay's back end, called by the console's FursaPay page (components/console/FursaPayOwner.tsx).
const CONSOLE_CONNECT = ['https://api.fursapay.com']

const FIREBASE_FRAMES = [
  'https://*.firebaseapp.com',
  ...(FIREBASE_AUTH_DOMAIN && !FIREBASE_AUTH_DOMAIN.endsWith('.firebaseapp.com') ? [`https://${FIREBASE_AUTH_DOMAIN}`] : []),
  'https://accounts.google.com',
  'https://apis.google.com',
]

function contentSecurityPolicy(nonce: string, stateproof: boolean) {
  const dev = process.env.NODE_ENV === 'development'
  // getstateproof.com loads nothing from other sites. receipters.com also allows the chat widget's
  // files, HTTPS images (the widget shows WhatsApp avatars) and Firebase sign-in.
  const widget = stateproof ? '' : ` ${CHAT_WIDGET}`
  const firebase = stateproof ? '' : ` ${[...FIREBASE_CONNECT, ...CONSOLE_CONNECT].join(' ')}`
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ''}`,
    `style-src 'self' 'unsafe-inline'${widget}`,
    `img-src 'self' data: blob:${stateproof ? '' : ' https:'}`,
    `font-src 'self' data:${widget}`,
    `connect-src 'self'${widget}${firebase}${dev ? ' ws:' : ''}`,
    "manifest-src 'self'",
    "worker-src 'self'",
    stateproof ? "frame-src 'none'" : `frame-src ${[...FIREBASE_FRAMES, ...CONSOLE_FRAMES].join(' ')}`,
    stateproof ? "frame-ancestors 'none'" : "frame-ancestors 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    ...(dev ? [] : ['upgrade-insecure-requests']),
  ].join('; ')
}

/** Passes the request on with the CSP (and any extra headers) set for Next.js and the browser. */
function withCsp(request: NextRequest, stateproof: boolean, extra: Record<string, string> = {}, rewriteTo?: URL) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64')
  const csp = contentSecurityPolicy(nonce, stateproof)
  const headers = new Headers(request.headers)
  headers.set('x-nonce', nonce)
  headers.set('Content-Security-Policy', csp)
  for (const [k, v] of Object.entries(extra)) headers.set(k, v)
  const response = rewriteTo ? NextResponse.rewrite(rewriteTo, { request: { headers } }) : NextResponse.next({ request: { headers } })
  response.headers.set('Content-Security-Policy', csp)
  return response
}

export async function middleware(request: NextRequest) {
  // Determine request path early and allow common assets/endpoints to bypass middleware
  const pathname = request.nextUrl.pathname
  // StateProof domains get their own browser-tab icon instead of the Receipters one.
  if (pathname === '/favicon.ico') {
    const h = (request.headers.get('x-forwarded-host') || request.headers.get('host') || '').split(',')[0].trim().toLowerCase().replace(/:\d+$/, '')
    if (STATEPROOF_HOSTS.includes(h)) return NextResponse.rewrite(new URL('/stateproof/favicon.ico', request.url))
  }
  const host = (request.headers.get('x-forwarded-host') || request.headers.get('host') || '')
    .split(',')[0].trim().toLowerCase().replace(/:\d+$/, '')
  if (pathname.startsWith('/api')) {
    if (isCrossSiteWrite(request, host)) {
      return NextResponse.json({ message: 'Requests from other websites are not allowed.' }, { status: 403 })
    }
    return NextResponse.next()
  }
  if (
    pathname === '/maintenance' ||
    pathname === '/maintenance.html' ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/_next/static') ||
    pathname.startsWith('/_next/image') ||
    pathname === '/favicon.ico'
  ) {
    return NextResponse.next()
  }

  // StateProof (Receipters LLC's US product) is served from this same app on its own domains.
  if (STATEPROOF_REDIRECT_HOSTS.includes(host)) {
    return NextResponse.redirect(`https://${STATEPROOF_HOST}${pathname}${request.nextUrl.search}`, 308)
  }
  if (STATEPROOF_HOSTS.includes(host)) {
    if (pathname === '/') return withCsp(request, true, {}, new URL('/stateproof', request.url))
    if (STATEPROOF_PAGES.includes(pathname)) return withCsp(request, true, {}, new URL(`/stateproof${pathname}`, request.url))
    if (pathname === '/states' || /^\/states\/[a-z-]+$/.test(pathname)) return withCsp(request, true, {}, new URL(`/stateproof${pathname}`, request.url))
    // Static files for the page (icon) are allowed; every other address goes to the landing page.
    if (pathname.startsWith('/stateproof/') && /\.[a-z0-9]+$/i.test(pathname)) return NextResponse.next()
    // Security contact file (RFC 9116), shared by both sites.
    if (pathname === '/.well-known/security.txt') return NextResponse.next()
    return NextResponse.redirect(`https://${host}/`, 308)
  }

  // Maintenance mode toggle. Off by default; set the MAINTENANCE_MODE environment
  // variable to "true" (and redeploy) to show the maintenance page site-wide.
  const maintenanceMode = process.env.MAINTENANCE_MODE === 'true'

  if (maintenanceMode) {
    // Try to fetch the public maintenance page; if that fails, use a small inline fallback HTML
    let html = ''
    try {
      const origin = request.nextUrl.origin
      const htmlResponse = await fetch(new URL('/maintenance', origin).toString())
      if (!htmlResponse.ok) throw new Error('Failed to fetch maintenance page')
      html = await htmlResponse.text()
    } catch (err) {
      // Fallback HTML ensures the live server shows the maintenance message instead of a 500
      html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>Service Unavailable</title></head>
<body>
  <h1>Service Unavailable</h1>
  <p>We are currently performing maintenance. Please check back later.</p>
</body>
</html>`
      console.error('Maintenance page fetch failed, using fallback HTML:', err)
    }

    return new NextResponse(html, {
      status: 503,
      statusText: 'Service Unavailable',
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Retry-After': '3600',
      },
    })
  }

  // Country version: the visitor's own choice if they made one, otherwise their country.
  const chosen = request.cookies.get(REGION_COOKIE)?.value
  const region = isRegion(chosen) ? chosen : regionFromCountry(request.headers.get('cloudfront-viewer-country'))
  return withCsp(request, false, { [REGION_HEADER]: region })
}

export const config = {
  matcher: [
    // Pages and API routes; static files don't need the CSP or the cross-site check.
    '/((?!_next/static|_next/image).*)',
  ],
}
