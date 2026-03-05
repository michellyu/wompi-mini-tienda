import { Module } from '@nestjs/common';
import { WompiService } from './wompi.service.js';

@Module({
  providers: [WompiService],
  exports: [WompiService]
})
export class WompiModule {}