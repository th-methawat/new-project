import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  createHello(name?: string) {
    return {
      action: 'create',
      message: `Created hello for ${name?.trim() || 'world'}`,
    };
  }

  updateHello(name?: string) {
    return {
      action: 'update',
      message: `Updated hello for ${name?.trim() || 'world'}`,
    };
  }
}
