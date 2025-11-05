import { Controller, Get, Headers, ValidationPipe } from '@nestjs/common';
import { HeadersDto } from './dto/headers.dto';
import { RequestHeader } from './pipes/request-header';

@Controller('header')
export class HeaderController {
  @Get()
  getHeader(
    @RequestHeader(
      new ValidationPipe({
        whitelist: true,
        validateCustomDecorators: true,
        transform: true,
      }),
    )
    header: HeadersDto,
  ) {
    return header;
  }
}
