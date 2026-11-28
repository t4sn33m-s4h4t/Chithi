import { NextRequest, NextResponse } from 'next/server';

export const config = {
  matcher: ['/admin/:path*'],
};

async function tokenFor(password: string): Promise<string> {
  const data = new TextEncoder().encode(`${password}:chithi-admin-v1`);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;
  // The login page itself must stay public, otherwise nobody can sign in.
  if (pathname === '/admin/login') {
    return NextResponse.next();
  }
  const adminPassword = process.env.ADMIN_PASSWORD;
  const cookie = req.cookies.get('chithi_admin')?.value;
  // Fail closed: with no password configured, nobody gets into /admin.
  if (!adminPassword || !cookie) {
    const url = req.nextUrl.clone();
    url.pathname = '/admin/login';
    return NextResponse.redirect(url);
  }
  const expected = await tokenFor(adminPassword);
  if (cookie !== expected) {
    const url = req.nextUrl.clone();
    url.pathname = '/admin/login';
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}
