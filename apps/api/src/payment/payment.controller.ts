import { Controller, Post, Get, Body, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Public } from '../auth/decorators/public.decorator';
import type { AuthenticatedUser } from '@cvlab/types';
import { PaymentService } from './payment.service';

@ApiTags('payment')
@Controller('payment')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Get('packs')
  @Public()
  @ApiOperation({ summary: 'List available credit packs' })
  getPacks() {
    return this.paymentService.getPacks();
  }

  @Post('initialize')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Initialize a credit purchase' })
  initialize(
    @CurrentUser() user: AuthenticatedUser,
    @Body() body: { packId: string },
  ) {
    return this.paymentService.initializePayment(user.id, body.packId);
  }

  @Post('webhook')
  @Public()
  @ApiOperation({ summary: 'CinetPay webhook (called by CinetPay)' })
  webhook(@Body() body: Record<string, string>) {
    return this.paymentService.handleWebhook(body);
  }

  @Get('simulate')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Simulate payment success (dev only)' })
  simulate(@Query('txn') transactionId: string) {
    return this.paymentService.simulateSuccess(transactionId);
  }
}
