/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  HttpCode,
  Query,
  ParseIntPipe,
  ParseBoolPipe,
  Patch,
  UsePipes,
  ValidationPipe,
  Delete,
  // UsePipes,
  // ValidationPipe,
} from '@nestjs/common';
import { CreatePropertyDto } from './dto/createProperty.dto';
// import { IdParamDto } from './dto/idParam.dto';
import { ParseIdPipe } from './pipes/parseIdpipes';
import { ZodValidationPipes } from './pipes/zodValidationPipes';
import { createPropertySchema } from './dto/createPropertyZod.dto';
import type { CreatePropertyZodDto } from './dto/createPropertyZod.dto';
import { RequestHeader } from './pipes/request-header';
import { HeadersDto } from './dto/headers.dto';
import { PropertyService } from './property.service';
import { IdParamDto } from './dto/idParam.dto';
import { UpdatePropertyDto } from './dto/updateProperty.dto';

@Controller('property')
export class PropertyController {
  // propertyService: PropertyService;
  constructor(private propertyService: PropertyService) {
    //Dont create your depedency , insted us DI in nestJs
    // this.propertyService = new PropertyService();
  }

  @Get()
  findAll() {
    return this.propertyService.findAll();
  }

  @Post()
  create(@Body() dto: CreatePropertyDto) {
    return this.propertyService.create(dto);
  }

  @Get(':id')
  getParamss(
    @Param('id', ParseIntPipe) id: number,
    // @Query('sort', ParseBoolPipe) sort,
  ) {
    return this.propertyService.findOne(id);
  }

  @Post('body')
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  @Post('body')
  // @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
  @UsePipes(new ZodValidationPipes(createPropertySchema as any))
  @HttpCode(203)
  body(
    @Body() //whitelist fo removing extra data in body and forbidNonWhitelisted for preenting extra data
    body: CreatePropertyZodDto,
  ) {
    return body;
  }
  update(
    // @Param() { id }: IdParamDto,
    @Param('id', ParseIdPipe) id,
    @Body()
    body: CreatePropertyDto,
  ) {
    return body;
  }

  @Patch(':id')
  updates(
    @Param('id', ParseIdPipe) id: number,
    @Body()
    body: UpdatePropertyDto,
    // @RequestHeader(
    //   new ValidationPipe({
    //     validateCustomDecorators: true,
    //   }),
    // )
    // header: HeadersDto,
  ) {
    return this.propertyService.update(id, body);
  }

  @Delete(':id')
  delete(@Param('id', ParseIdPipe) id: number) {
    return this.propertyService.delete(id);
  }
}
