import { Injectable } from '@nestjs/common';

@Injectable()
export class WompiService {
  async createTransaction(amountInCents: number, currency: string) {
    // Aquí iría la llamada a Wompi Sandbox
    // Por ahora devolvemos un mock para pruebas
    return { id: 'txn_test_123', status: 'PENDING', reference: `REF-${Date.now()}` };
  }
}