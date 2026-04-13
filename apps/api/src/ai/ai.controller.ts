import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { CreditsGuard, RequireCredits } from '../auth/guards/credits.guard';
import type { AuthenticatedUser } from '@cvlab/types';
import { AiService } from './ai.service';
import { UsersService } from '../users/users.service';

@ApiTags('ai')
@ApiBearerAuth()
@UseGuards(CreditsGuard)
@Controller('ai')
export class AiController {
  constructor(
    private readonly aiService: AiService,
    private readonly usersService: UsersService,
  ) {}

  @Post('improve/summary')
  @RequireCredits(2)
  @ApiOperation({ summary: 'Improve CV summary with AI (2 credits)' })
  async improveSummary(
    @CurrentUser() user: AuthenticatedUser,
    @Body() body: { content: string; context?: { jobTitle?: string } },
  ) {
    const result = await this.aiService.improveSummary(body.content, body.context);
    await this.usersService.debitCredits(user.id, 2, 'AI_IMPROVEMENT', 'Amélioration résumé CV');
    return result;
  }

  @Post('improve/experience')
  @RequireCredits(2)
  @ApiOperation({ summary: 'Improve CV experience with AI (2 credits)' })
  async improveExperience(
    @CurrentUser() user: AuthenticatedUser,
    @Body() body: { content: string; context?: { jobTitle?: string } },
  ) {
    const result = await this.aiService.improveExperience(body.content, body.context);
    await this.usersService.debitCredits(user.id, 2, 'AI_IMPROVEMENT', 'Amélioration expérience CV');
    return result;
  }

  @Post('analyze')
  @RequireCredits(8)
  @ApiOperation({ summary: 'Analyze CV with AI scoring (8 credits)' })
  async analyzeCV(
    @CurrentUser() user: AuthenticatedUser,
    @Body() body: {
      cv: {
        summary?: string;
        experiences: Array<{ title: string; company: string; description: string }>;
        skills: Array<{ name: string }>;
        education: Array<{ degree: string; school: string }>;
      };
      jobDescription?: string;
    },
  ) {
    const result = await this.aiService.analyzeCV(body.cv, body.jobDescription);
    await this.usersService.debitCredits(user.id, 8, 'ANALYSIS', 'Analyse CV IA');
    return result;
  }

  @Post('cover-letter')
  @RequireCredits(5)
  @ApiOperation({ summary: 'Generate cover letter with AI (5 credits)' })
  async generateCoverLetter(
    @CurrentUser() user: AuthenticatedUser,
    @Body() body: {
      name: string;
      jobTitle: string;
      company: string;
      summary: string;
      skills: string[];
      tone?: string;
    },
  ) {
    const result = await this.aiService.generateCoverLetter(body);
    await this.usersService.debitCredits(user.id, 5, 'COVER_LETTER', 'Génération lettre de motivation');
    return result;
  }

  @Post('interview-prep')
  @RequireCredits(10)
  @ApiOperation({ summary: 'Generate interview preparation (10 credits)' })
  async prepareInterview(
    @CurrentUser() user: AuthenticatedUser,
    @Body() body: { jobTitle: string; company: string; jobDescription?: string },
  ) {
    const result = await this.aiService.prepareInterview(body);
    await this.usersService.debitCredits(user.id, 10, 'INTERVIEW_PREP', 'Préparation entretien');
    return result;
  }
}
