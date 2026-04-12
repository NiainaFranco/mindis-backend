import { IsContactValide } from '@src/utils/validate-contact.util';
import { IsDefined, IsString, IsUUID } from 'class-validator';

export class MarkOrderHasDeliveredDto {
  @IsString()
  @IsUUID()
  @IsDefined()
  id: string;
  @IsString()
  @IsDefined()
  @IsContactValide()
  contact: string;
  @IsString()
  @IsDefined()
  name: string;
}