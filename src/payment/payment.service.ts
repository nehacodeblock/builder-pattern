import { Injectable } from '@nestjs/common';
import { PaymentBuilder } from './builder/payment.builder';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { PaymentProvider } from './payment-provider.enum';

@Injectable()
export class PaymentService {
  createPayment(dto: CreatePaymentDto) {
    const builder = new PaymentBuilder(dto.provider)
      .setAmt(dto.amt)
      .setCurrency(dto.currency);
    if (dto.desc) {
      builder.setDesc(dto.desc);
    }

    builder.build();

    return builder;
  }
}
