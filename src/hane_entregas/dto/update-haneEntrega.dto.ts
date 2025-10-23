import { PartialType } from '@nestjs/mapped-types';
import { CreateHaneEntregaDto } from './create-haneEntrega.dto';

export class UpdateHaneEntregaDto extends PartialType(CreateHaneEntregaDto) {}
