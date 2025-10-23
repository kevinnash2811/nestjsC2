import { Module } from '@nestjs/common';
import { HanqReservasService } from './hanqReservas.service';
import { HanqReservasController } from './hanqReservas.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { HanqReserva, RolesSchema } from './entities/hanqReservas.entity';

@Module({
  controllers: [HanqReservasController],
  providers: [HanqReservasService],
  imports: [
    MongooseModule.forFeature([
      {
        name: HanqReserva.name,
        schema: RolesSchema,
      },
    ])
  ]
})
export class HanqReservasModule {}
