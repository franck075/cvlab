import { Controller, Get, Patch, Body, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import type { AuthenticatedUser } from '@cvlab/types';
import { UsersService } from './users.service';

@ApiTags('users')
@ApiBearerAuth()
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  @ApiOperation({ summary: 'Get current user profile' })
  me(@CurrentUser() user: AuthenticatedUser) {
    return this.usersService.findById(user.id);
  }

  @Get('me/credits')
  @ApiOperation({ summary: 'Get current user credits balance' })
  credits(@CurrentUser() user: AuthenticatedUser) {
    return this.usersService.getCredits(user.id);
  }

  @Get('me/credits/history')
  @ApiOperation({ summary: 'Get credit usage history' })
  creditHistory(
    @CurrentUser() user: AuthenticatedUser,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.usersService.getCreditHistory(user.id, page ?? 1, limit ?? 20);
  }

  @Patch('me')
  @ApiOperation({ summary: 'Update current user profile' })
  updateProfile(
    @CurrentUser() user: AuthenticatedUser,
    @Body() body: { name?: string; title?: string; phone?: string; city?: string; country?: string },
  ) {
    return this.usersService.updateProfile(user.id, body);
  }
}
