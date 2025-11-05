import { IsNumber, IsString, Length } from 'class-validator';

export class CreatePropertyDto {
  @IsString()
  @Length(2, 10, { groups: ['create'] })
  @Length(1, 10, { groups: ['update'] })
  name: string;

  @IsString()
  description: string;

  @IsNumber()
  price: number;
}
