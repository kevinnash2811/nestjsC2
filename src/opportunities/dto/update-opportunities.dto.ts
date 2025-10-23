import { PartialType } from '@nestjs/mapped-types';
import { CreateOpportunitiDto } from './create-opportunities.dto';

export class UpdateOpportunitiDto extends PartialType(CreateOpportunitiDto) {}
