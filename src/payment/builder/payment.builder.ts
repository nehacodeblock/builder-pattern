import { error } from 'console';
import { PaymentRequestPayload } from '../payload/payment-request.payload';
import { PaymentProvider } from '../payment-provider.enum';
export class PaymentBuilder {
  private readonly payment: PaymentRequestPayload;

  constructor(provider: PaymentProvider) {
    this.payment = new PaymentRequestPayload();
    this.payment.provider = provider;
  }

  setAmt(amt: number): this {
    this.payment.amt = amt;
    return this;
  }
  setCurrency(currency: string): this {
    this.payment.currency = currency;
    return this;
  }
  setDesc(desc: string): this {
    this.payment.desc = desc;
    return this;
  }

  build(): PaymentRequestPayload {
    if (!this.payment.currency) {
      throw new Error('currency is required');
    }

    if (!this.payment.amt || this.payment.amt <= 0) {
      throw new Error('Amount should be greater than 0');
    }
    return this.payment;
  }
}
