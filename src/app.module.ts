import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module.js';
import { ProductsModule } from './products/products.module.js';
import { CustomersModule } from './customers/customers.module.js';
import { DeliveriesModule } from './deliveries/deliveries.module.js';
import { TransactionsModule } from './transactions/transactions.module.js';
import { WompiModule } from './wompi/wompi.module.js';

@Module({
  imports: [
    PrismaModule,
    ProductsModule,
    CustomersModule,
    DeliveriesModule,
    TransactionsModule,
    WompiModule,
  ],
})
export class AppModule {}