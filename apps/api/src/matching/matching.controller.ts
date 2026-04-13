import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { CreditsGuard, RequireCredits } from '../auth/guards/credits.guard';
import type { AuthenticatedUser } from '@cvlab/types';
import { MatchingService } from './matching.service';
import { UsersService } from '../users/users.service';

@ApiTags('matching')
@ApiBearerAuth()
@Controller('matching')
export class MatchingController {
  constructor(
    private readonly matchingService: MatchingService,
    private readonly usersService: UsersService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Match a CV against a single job' })
  match(@Body() body: {
    cv: { skills: string[]; experiences: Array<{ title: string; company: string; description?: string }>; education: Array<{ degree: string; school: string }>; summary?: string; title?: string };
    job: { title: string; description: string; skills: string[]; experienceLevel?: string };
  }) {
    return this.matchingService.matchCVToJob(body.cv, body.job);
  }

  @Post('batch')
  @UseGuards(CreditsGuard)
  @RequireCredits(2)
  @ApiOperation({ summary: 'Match a CV against multiple jobs (2 credits)' })
  async matchBatch(
    @CurrentUser() user: AuthenticatedUser,
    @Body() body: {
      cv: { skills: string[]; experiences: Array<{ title: string; company: string; description?: string }>; education: Array<{ degree: string; school: string }>; summary?: string; title?: string };
      jobIds: string[];
    },
  ) {
    const results = await this.matchingService.matchBatch(body.cv, body.jobIds);
    await this.usersService.debitCredits(user.id, 2, 'ANALYSIS', `Matching batch (${body.jobIds.length} offres)`);
    return results;
  }
}
