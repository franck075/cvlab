import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createHash } from 'crypto';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';

const CINETPAY_API_URL = 'https://api-checkout.cinetpay.com/v2';

export const CREDIT_PACKS = [
  { id: 'discovery', name: 'Découverte', credits: 20, amount: 1000, currency: 'XOF' },
  { id: 'standard', name: 'Standard', credits: 60, amount: 2500, currency: 'XOF' },
  { id: 'pro', name: 'Pro', credits: 150, amount: 5000, currency: 'XOF' },
  { id: 'premium', name: 'Premium', credits: 400, amount: 10000, currency: 'XOF' },
] as const;

@Injectable()
export class PaymentService {
  private readonly logger = new Logger(PaymentService.name);
  private readonly apiKey: string;
  private readonly siteId: string;
  private readonly secretKey: string;
  private readonly mode: string;
  private readonly appUrl: string;
  private readonly apiUrl: string;

  constructor(
    private readonly config: ConfigService,
    private readonly prisma: PrismaService,
    private readonly usersService: UsersService,
  ) {
    this.apiKey = config.get<string>('CINETPAY_API_KEY', '');
    this.siteId = config.get<string>('CINETPAY_SITE_ID', '');
    this.secretKey = config.get<string>('CINETPAY_SECRET_KEY', '');
    this.mode = config.get<string>('CINETPAY_MODE', 'SANDBOX');
    this.appUrl = config.get<string>('CORS_ORIGIN', 'http://localhost:3000');
    this.apiUrl = config.get<string>('NEXT_PUBLIC_API_URL', 'http://localhost:3001');
  }

  getPacks() {
    return CREDIT_PACKS;
  }

  async initializePayment(userId: string, packId: string) {
    const pack = CREDIT_PACKS.find((p) => p.id === packId);
    if (!pack) throw new BadRequestException('Pack de crédits invalide');

    const gatewayId = `CV${Date.now().toString(36)}${Math.random().toString(36).substring(2, 8)}`.toUpperCase();

    const transaction = await this.prisma.transaction.create({
      data: {
        userId,
        gatewayId,
        amount: pack.amount,
        currency: pack.currency,
        credits: pack.credits,
        packName: pack.name,
        status: 'PENDING',
        paymentMethod: 'ORANGE_MONEY', // default, updated on webhook
      },
    });

    // If CinetPay not configured, return simulation
    if (!this.apiKey || !this.siteId) {
      this.logger.warn('CinetPay not configured, using simulation mode');
      return {
        gatewayId,
        paymentUrl: `${this.appUrl}/dashboard/credits?simulate=true&txn=${gatewayId}`,
        mode: 'simulation',
      };
    }

    const response = await fetch(`${CINETPAY_API_URL}/payment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        apikey: this.apiKey,
        site_id: this.siteId,
        transaction_id: gatewayId,
        amount: pack.amount,
        currency: pack.currency,
        description: `Achat pack ${pack.name} (${pack.credits} crédits)`,
        notify_url: `${this.apiUrl}/api/payment/webhook`,
        return_url: `${this.appUrl}/dashboard/credits?status=success`,
        cancel_url: `${this.appUrl}/dashboard/credits?status=cancelled`,
        channels: 'ALL',
      }),
    });

    if (!response.ok) {
      throw new BadRequestException('CinetPay: impossible d\'initialiser le paiement');
    }

    const data = await response.json();
    if (data.code !== '201') {
      throw new BadRequestException(`CinetPay: ${data.message}`);
    }

    return { gatewayId, paymentUrl: data.data.payment_url, mode: this.mode.toLowerCase() };
  }

  verifySignature(body: Record<string, string>): boolean {
    const data = `${body.cpm_site_id}${body.cpm_trans_id}${body.cpm_trans_date}${body.cpm_amount}${body.cpm_currency}${this.secretKey}`;
    return createHash('md5').update(data).digest('hex') === body.signature;
  }

  async handleWebhook(body: Record<string, string>) {
    const gatewayId = body.cpm_trans_id;
    if (!gatewayId) throw new BadRequestException('Missing transaction ID');

    // Idempotency check
    const existing = await this.prisma.transaction.findUnique({
      where: { gatewayId },
    });
    if (!existing) throw new BadRequestException('Transaction not found');
    if (existing.status === 'SUCCESS') {
      this.logger.log(`Webhook already processed for ${gatewayId}`);
      return { status: 'already_processed' };
    }

    // Verify signature in production
    if (this.mode === 'PRODUCTION' && !this.verifySignature(body)) {
      this.logger.error(`Invalid signature for ${gatewayId}`);
      await this.prisma.transaction.update({
        where: { gatewayId },
        data: { status: 'FAILED', errorMessage: 'Invalid signature' },
      });
      throw new BadRequestException('Invalid signature');
    }

    const status = body.cpm_result === '00' ? 'SUCCESS' : 'FAILED';

    await this.prisma.transaction.update({
      where: { gatewayId },
      data: { status: status as never },
    });

    if (status === 'SUCCESS') {
      await this.usersService.creditUser(
        existing.userId,
        existing.credits,
        'PURCHASE',
        `Achat de ${existing.credits} crédits`,
      );

      await this.prisma.notification.create({
        data: {
          userId: existing.userId,
          title: 'Paiement réussi !',
          message: `${existing.credits} crédits ont été ajoutés à votre compte.`,
          type: 'SUCCESS',
          actionUrl: '/dashboard/credits',
        },
      });

      this.logger.log(`Payment success: ${gatewayId} - ${existing.credits} credits`);
    }

    return { status };
  }

  async simulateSuccess(gatewayId: string) {
    return this.handleWebhook({
      cpm_trans_id: gatewayId,
      cpm_result: '00',
      cpm_site_id: this.siteId,
      cpm_trans_date: new Date().toISOString(),
      cpm_amount: '0',
      cpm_currency: 'XOF',
      payment_method: 'SIMULATION',
      signature: '',
    });
  }
}
