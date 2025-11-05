/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { ExecutionContext, createParamDecorator } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validateOrReject } from 'class-validator';

export const RequestHeader = createParamDecorator(
  async (targetDTO: any, ctx: ExecutionContext) => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    const headers = ctx.switchToHttp().getRequest().headers;

    // Transform plain headers into DTO instance
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const dto = plainToInstance(targetDTO, headers, {
      excludeExtraneousValues: true, // respects @Expose
    });
    await validateOrReject(dto);
    return dto;
  },
);
