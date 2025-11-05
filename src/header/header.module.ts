import { Module, ValidationPipe } from '@nestjs/common';
import { HeaderController } from './header.controller';
import { APP_PIPE } from '@nestjs/core';

@Module({
  controllers: [HeaderController],
  providers: [
    {
      provide: APP_PIPE,
      useValue: new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: {
          enableImplicitConversion: true,
        },
      }),
    },
  ],
})
export class HeaderModule {}
