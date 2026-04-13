/**
 * @cvlab/types
 *
 * Types et DTOs partagés entre apps/web (Next.js) et apps/api (NestJS).
 *
 * Convention :
 * - Les enums et types métier qui correspondent au schema Prisma sont
 *   re-exportés depuis @cvlab/database (source de vérité).
 * - Les DTOs spécifiques API/UI sont définis ici.
 */

export * from './auth';
export * from './common';
