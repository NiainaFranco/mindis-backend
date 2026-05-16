import { Transform } from 'class-transformer';
import {
  IsDefined,
  IsNumberString,
  IsOptional,
} from 'class-validator';

export class PagerDto {
  @IsDefined()
  @Transform(({ value }) => parseInt(value))
  page: number = 1;
  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  perPage: number = 10;
}
