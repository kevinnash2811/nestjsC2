import { PartialType } from '@nestjs/swagger';
import { CreateHanqReservasDto } from './create-hanqReservas.dto';

export class UpdateHanqReservasDto extends PartialType(CreateHanqReservasDto) {}
