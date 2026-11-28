import { NextRequest, NextResponse } from 'next/server';
import { createHash, timingSafeEqual } from 'node:crypto';

export const runtime = 'nodejs';

function tokenFor(password: string): Buffer {
  return createHash('sha256').update(`${password}:chithi-admin-v1`).digest();
}

export async function POST(req: NextRequest) {
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    return NextResponse.json(
      { ok: false, error: 'Admin password is not set yet. Set ADMIN_PASSWORD in Vercel (Project Settings → Environment Variables) and redeploy.' },
      { status: 503 },
    );
  }
  let password = '';
  try {
    const body = await req.json();
    password = typeof body?.password === 'string' ? body.password : '';
  } catch {
    password = '';
  }
  if (!password) {
    return NextResponse.json({ ok: false, error: 'Enter the admin password.' }, { status: 400 });
  }
  const expected = tokenFor(adminPassword);
  const given = tokenFor(password);
  const match = expected.length === given.length && timingSafeEqual(expected, given);
  if (!match) {
    return NextResponse.json({ ok: false, error: 'Wrong password.' }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set('chithi_admin', expected.toString('hex'), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
  return res;
}
