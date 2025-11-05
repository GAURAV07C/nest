import { Expose } from 'class-transformer';
import { IsString } from 'class-validator';

export class HeadersDto {
  @Expose({ name: 'access-token' })
  @IsString()
  accessToken: string;
}
