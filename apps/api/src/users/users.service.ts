import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { CreditType } from '@cvlab/database';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        avatar: true,
        role: true,
        credits: true,
        phone: true,
        emailVerified: true,
        createdAt: true,
      },
    });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async getCredits(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { credits: true },
    });
    if (!user) throw new NotFoundException('User not found');
    return { credits: user.credits };
  }

  async debitCredits(userId: string, amount: number, type: CreditType, description: string) {
    return this.prisma.$transaction(async (tx) => {
      const user = await tx.user.findUnique({
        where: { id: userId },
        select: { credits: true },
      });

      if (!user) throw new NotFoundException('User not found');
      if (user.credits < amount) {
        throw new BadRequestException(
          `Crédits insuffisants. Requis: ${amount}, Disponible: ${user.credits}`,
        );
      }

      const updated = await tx.user.update({
        where: { id: userId },
        data: { credits: { decrement: amount } },
        select: { credits: true },
      });

      await tx.creditHistory.create({
        data: {
          userId,
          amount: -amount,
          balance: updated.credits,
          type,
          description,
        },
      });

      return { credits: updated.credits };
    });
  }

  async creditUser(userId: string, amount: number, type: CreditType, description: string) {
    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.user.update({
        where: { id: userId },
        data: { credits: { increment: amount } },
        select: { credits: true },
      });

      await tx.creditHistory.create({
        data: {
          userId,
          amount,
          balance: updated.credits,
          type,
          description,
        },
      });

      return { credits: updated.credits };
    });
  }

  async getCreditHistory(userId: string, page = 1, limit = 20) {
    const [items, total] = await Promise.all([
      this.prisma.creditHistory.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.creditHistory.count({ where: { userId } }),
    ]);
    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async updateProfile(userId: string, data: { name?: string; phone?: string }) {
    return this.prisma.user.update({
      where: { id: userId },
      data,
      select: {
        id: true,
        name: true,
        email: true,
        avatar: true,
        role: true,
        credits: true,
        phone: true,
      },
    });
  }
}
