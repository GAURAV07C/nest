/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { ExecutionContext, createParamDecorator } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
// import { validateOrReject } from 'class-validator';

export const RequestHeader = createParamDecorator(
  (targetDTo: any, ctx: ExecutionContext) => {
    const headers = ctx.switchToHttp().getRequest().headers;
    const dto = plainToInstance(targetDTo, headers, {
      excludeExtraneousValues: true,
    });
    // await validateOrReject(dto);
    return dto;
  },
);

// import { ExecutionContext, createParamDecorator } from '@nestjs/common';
// import { plainToInstance } from 'class-transformer';
// // import { validateOrReject } from 'class-validator';

// export const RequestHeader = createParamDecorator(
//   async (DtoClass: any, ctx: ExecutionContext) => {
//     const request = ctx.switchToHttp().getRequest();
//     const headers = request.headers;

//     // Transform to DTO so Nest’s global ValidationPipe can handle it automatically
//     const dto = plainToInstance(DtoClass, headers, {
//       excludeExtraneousValues: true,
//     });

//     // await validateOrReject(dto);
//     return dto;
//   },
// );
