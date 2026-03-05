import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';

@Global() // 👈 MUY IMPORTANTE (lo hace disponible en toda la app)
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}