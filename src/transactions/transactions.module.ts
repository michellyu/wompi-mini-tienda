import { Module } from '@nestjs/common';
import { TransactionsService } from './transactions.service.js';
import { TransactionsController } from './transactions.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { WompiModule } from '../wompi/wompi.module.js';

@Module({
  imports: [PrismaModule, WompiModule],
  providers: [TransactionsService],
  controllers: [TransactionsController],
})
export class TransactionsModule {}