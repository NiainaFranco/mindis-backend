import { PagerDto } from '@src/utils/dto/pager.dto';
import { IsContactValide } from '@src/utils/validate-contact.util';
import { IsString } from 'class-validator';

export class GetOrderQueryDto extends PagerDto {
  @IsString()
  name: string;
  @IsString()
  @IsContactValide()
  contact: string;
}