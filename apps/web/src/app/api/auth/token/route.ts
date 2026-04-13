import { NextResponse } from 'next/server';
import { SignJWT } from 'jose';
import { auth } from '@/lib/auth';

/**
 * GET /api/auth/token
 *
 * Returns a signed JWT that the frontend can send as Bearer token
 * to the NestJS API. The JWT is signed with JWT_SECRET (same secret
 * that NestJS uses to verify).
 */
export async function GET() {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const secret = process.env.JWT_SECRET || process.env.NEXTAUTH_SECRET;
  if (!secret) {
    return NextResponse.json({ error: 'Server misconfigured' }, { status: 500 });
  }

  const user = session.user as { id: string; email?: string; role?: string };

  const token = await new SignJWT({
    sub: user.id,
    email: user.email ?? '',
    role: user.role ?? 'USER',
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('30d')
    .sign(new TextEncoder().encode(secret));

  return NextResponse.json({ token });
}
