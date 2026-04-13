import { Controller, Get, Post, Patch, Delete, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Public } from '../auth/decorators/public.decorator';
import type { AuthenticatedUser } from '@cvlab/types';
import { CvService } from './cv.service';

@ApiTags('cv')
@ApiBearerAuth()
@Controller('cv')
export class CvController {
  constructor(private readonly cvService: CvService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new CV' })
  create(
    @CurrentUser() user: AuthenticatedUser,
    @Body() body: { title: string; templateId: string; personalInfo?: Record<string, unknown>; summary?: string },
  ) {
    return this.cvService.create(user.id, body);
  }

  @Get()
  @ApiOperation({ summary: 'List user CVs' })
  findAll(@CurrentUser() user: AuthenticatedUser) {
    return this.cvService.findAllByUser(user.id);
  }

  @Get('templates')
  @Public()
  @ApiOperation({ summary: 'List all CV templates' })
  getTemplates() {
    return this.cvService.getTemplates();
  }

  @Get('templates/:slug')
  @Public()
  @ApiOperation({ summary: 'Get a single CV template' })
  getTemplate(@Param('slug') slug: string) {
    return this.cvService.getTemplate(slug);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single CV' })
  findOne(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.cvService.findById(id, user.id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a CV' })
  update(
    @Param('id') id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Body() body: { title?: string; templateId?: string; content?: Record<string, unknown> },
  ) {
    return this.cvService.update(id, user.id, body);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a CV' })
  remove(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.cvService.delete(id, user.id);
  }
}
