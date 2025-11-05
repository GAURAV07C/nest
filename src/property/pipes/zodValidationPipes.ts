/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  BadRequestException,
} from '@nestjs/common';
import { ZodSchema } from 'zod/v3';

@Injectable()
export class ZodValidationPipes implements PipeTransform {
  constructor(private schema: ZodSchema) {}

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  transform(value: any, metadata: ArgumentMetadata) {
    const parsedvalue = this.schema.safeParse(value);

    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    if (parsedvalue.success) return parsedvalue.data;

    throw new BadRequestException(parsedvalue.error.format());
  }
}
