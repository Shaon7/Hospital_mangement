import { Module } from '@nestjs/common';
import { BillingController } from './billing.controller';
import { BillingService } from './billing.service';
import { Bill } from './bill.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BillingItem } from './billingItem.entity';
import { Invoice } from './invoice.entity';

@Module({
    imports:[TypeOrmModule.forFeature([Bill,BillingItem,Invoice])],
    controllers: [BillingController],
    providers: [BillingService]
})
export class BillingModule {}
