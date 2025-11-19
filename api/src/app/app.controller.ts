import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';

import { AppService } from './app.service';

@Controller('todos')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getData() {
    return this.appService.getData();
  }

  @Post()
  create(@Body('title') title: string) {
    return this.appService.create(title);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.appService.delete(id);
  }

  @Patch(':id')
  toggle(@Param('id') id: string) {
    return this.appService.toggle(id);
  }
}
