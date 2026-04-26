import { Body, Controller, Get, Post, Put } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('hello')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('world')
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('create')
  createHello(@Body('name') name?: string) {
    return this.appService.createHello(name);
  }

  @Put('update')
  updateHello(@Body('name') name?: string) {
    return this.appService.updateHello(name);
  }
}
