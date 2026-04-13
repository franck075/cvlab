import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class JobsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(params: {
    page?: number;
    limit?: number;
    search?: string;
    city?: string;
    contractType?: string;
    experienceLevel?: string;
  }) {
    const { page = 1, limit = 20, search, city, contractType, experienceLevel } = params;

    const where = {
      isActive: true,
      ...(search && {
        OR: [
          { title: { contains: search, mode: 'insensitive' as const } },
          { company: { contains: search, mode: 'insensitive' as const } },
          { description: { contains: search, mode: 'insensitive' as const } },
        ],
      }),
      ...(city && { locationCity: { contains: city, mode: 'insensitive' as const } }),
      ...(contractType && { contractType: contractType as never }),
      ...(experienceLevel && { experienceLevel: experienceLevel as never }),
    };

    const [items, total] = await Promise.all([
      this.prisma.jobOffer.findMany({
        where,
        orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.jobOffer.count({ where }),
    ]);

    return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findById(id: string) {
    const job = await this.prisma.jobOffer.findUnique({ where: { id } });
    if (!job) throw new NotFoundException('Job offer not found');
    await this.prisma.jobOffer.update({
      where: { id },
      data: { viewsCount: { increment: 1 } },
    });
    return job;
  }

  async create(data: {
    title: string;
    company: string;
    description: string;
    locationCity?: string;
    locationCountry?: string;
    contractType: string;
    experienceLevel: string;
    salaryMin?: number;
    salaryMax?: number;
    skills: string[];
  }) {
    return this.prisma.jobOffer.create({
      data: {
        ...data,
        contractType: data.contractType as never,
        experienceLevel: data.experienceLevel as never,
        source: 'manual',
        isActive: true,
      },
    });
  }

  async update(id: string, data: Record<string, unknown>) {
    const job = await this.prisma.jobOffer.findUnique({ where: { id } });
    if (!job) throw new NotFoundException('Job offer not found');
    return this.prisma.jobOffer.update({ where: { id }, data: data as never });
  }

  async delete(id: string) {
    await this.prisma.jobOffer.delete({ where: { id } });
    return { deleted: true };
  }
}
