/**
 * Payload du JWT signé par NextAuth (côté Next) et vérifié par NestJS.
 * Doit rester minimal - les données mutables (credits) sont fetchées en DB.
 */
export interface JwtPayload {
  sub: string;
  email: string;
  role: 'USER' | 'ADMIN' | 'SUPERADMIN';
  iat?: number;
  exp?: number;
}

export interface AuthenticatedUser {
  id: string;
  email: string;
  role: 'USER' | 'ADMIN' | 'SUPERADMIN';
}
