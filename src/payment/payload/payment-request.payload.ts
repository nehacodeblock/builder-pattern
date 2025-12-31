import { PaymentProvider } from '../payment-provider.enum';

export class PaymentRequestPayload {
  provider: PaymentProvider;
  amt: number;
  currency: string;
  desc?: string;
}
