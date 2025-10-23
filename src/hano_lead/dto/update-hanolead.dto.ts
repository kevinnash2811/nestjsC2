import { PartialType } from '@nestjs/swagger';
import { CreateHanoLeadDto } from './create-hanolead.dto';

export class UpdateHanoLeadDto extends PartialType(CreateHanoLeadDto) {}
