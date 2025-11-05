import { Controller, Get, Req } from '@nestjs/common';
import express from 'express';

@Controller('user')
export class UserController {
  @Get('/profile')
  getProfile(@Req() req: express.Request) {
    console.log(req);
    return req.ip;
  }
}
