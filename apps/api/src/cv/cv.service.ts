import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CvService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, data: {
    title: string;
    templateId: string;
    personalInfo?: Record<string, unknown>;
    summary?: string;
  }) {
    return this.prisma.builtCV.create({
      data: {
        userId,
        title: data.title,
        templateId: data.templateId,
        personalInfo: (data.personalInfo ?? {}) as never,
        summary: data.summary,
      },
    });
  }

  async findAllByUser(userId: string) {
    return this.prisma.builtCV.findMany({
      where: { userId },
      orderBy: { updatedAt: 'desc' },
      include: { template: { select: { name: true, slug: true, category: true } } },
    });
  }

  async findById(id: string, userId: string) {
    const cv = await this.prisma.builtCV.findUnique({
      where: { id },
      include: {
        template: true,
        analyses: { orderBy: { createdAt: 'desc' }, take: 1 },
      },
    });
    if (!cv) throw new NotFoundException('CV not found');
    if (cv.userId !== userId) throw new ForbiddenException('Not authorized');
    return cv;
  }

  async update(id: string, userId: string, data: Record<string, unknown>) {
    const cv = await this.prisma.builtCV.findUnique({ where: { id } });
    if (!cv) throw new NotFoundException('CV not found');
    if (cv.userId !== userId) throw new ForbiddenException('Not authorized');
    return this.prisma.builtCV.update({ where: { id }, data: data as never });
  }

  async delete(id: string, userId: string) {
    const cv = await this.prisma.builtCV.findUnique({ where: { id } });
    if (!cv) throw new NotFoundException('CV not found');
    if (cv.userId !== userId) throw new ForbiddenException('Not authorized');
    await this.prisma.builtCV.delete({ where: { id } });
    return { deleted: true };
  }

  async getTemplates() {
    return this.prisma.cVTemplate.findMany({ orderBy: { name: 'asc' } });
  }

  async getTemplate(slug: string) {
    const template = await this.prisma.cVTemplate.findUnique({ where: { slug } });
    if (!template) throw new NotFoundException('Template not found');
    return template;
  }
}
