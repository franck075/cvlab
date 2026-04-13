import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Public } from '../auth/decorators/public.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { JobsService } from './jobs.service';

@ApiTags('jobs')
@Controller('jobs')
export class JobsController {
  constructor(private readonly jobsService: JobsService) {}

  @Get()
  @Public()
  @ApiOperation({ summary: 'List job offers (public, paginated)' })
  findAll(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('search') search?: string,
    @Query('city') city?: string,
    @Query('contractType') contractType?: string,
    @Query('experienceLevel') experienceLevel?: string,
  ) {
    return this.jobsService.findAll({ page, limit, search, city, contractType, experienceLevel });
  }

  @Get(':id')
  @Public()
  @ApiOperation({ summary: 'Get a job offer detail' })
  findOne(@Param('id') id: string) {
    return this.jobsService.findById(id);
  }

  @Post()
  @ApiBearerAuth()
  @UseGuards(RolesGuard)
  @Roles('ADMIN', 'SUPERADMIN')
  @ApiOperation({ summary: 'Create a job offer (admin only)' })
  create(@Body() body: {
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
    return this.jobsService.create(body);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @UseGuards(RolesGuard)
  @Roles('ADMIN', 'SUPERADMIN')
  @ApiOperation({ summary: 'Update a job offer (admin only)' })
  update(@Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.jobsService.update(id, body);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(RolesGuard)
  @Roles('ADMIN', 'SUPERADMIN')
  @ApiOperation({ summary: 'Delete a job offer (admin only)' })
  remove(@Param('id') id: string) {
    return this.jobsService.delete(id);
  }
}
