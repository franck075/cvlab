import { CanActivate, ExecutionContext, Injectable, BadRequestException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PrismaService } from '../../prisma/prisma.service';
import type { AuthenticatedUser } from '@cvlab/types';

export const CREDITS_KEY = 'requiredCredits';

export function RequireCredits(amount: number) {
  return (target: object, propertyKey?: string | symbol, descriptor?: PropertyDescriptor) => {
    if (descriptor) {
      Reflect.defineMetadata(CREDITS_KEY, amount, descriptor.value as object);
    }
    return descriptor;
  };
}

@Injectable()
export class CreditsGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredCredits = this.reflector.get<number>(
      CREDITS_KEY,
      context.getHandler(),
    );

    if (!requiredCredits || requiredCredits <= 0) return true;

    const request = context.switchToHttp().getRequest<{ user: AuthenticatedUser }>();
    const user = request.user;
    if (!user) throw new BadRequestException('Authentication required');

    const dbUser = await this.prisma.user.findUnique({
      where: { id: user.id },
      select: { credits: true },
    });

    if (!dbUser || dbUser.credits < requiredCredits) {
      throw new BadRequestException(
        `Crédits insuffisants. Requis: ${requiredCredits}, Disponible: ${dbUser?.credits ?? 0}`,
      );
    }

    return true;
  }
}
