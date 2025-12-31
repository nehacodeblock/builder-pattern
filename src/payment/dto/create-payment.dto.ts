import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { PaymentProvider } from '../payment-provider.enum';

export class CreatePaymentDto {
  @IsEnum(PaymentProvider, {
    message: 'provider should be either stripe or paypal',
  })
  provider: PaymentProvider;
  @IsNumber()
  amt: number;
  @IsString()
  currency: string;

  @IsOptional()
  @IsString()
  desc?: string;
}
