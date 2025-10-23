import { Module } from '@nestjs/common';
import { HaneEntregasService } from './haneEntregas.service';
import { HaneEntregasController } from './haneEntregas.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { HaneEntrega, RolesSchema } from './entities/haneEntrega.entity';

@Module({
  controllers: [HaneEntregasController],
  providers: [HaneEntregasService],
  imports: [
    MongooseModule.forFeature([
      {
        name: HaneEntrega.name,
        schema: RolesSchema,
      },
    ])
  ]
})
export class HaneEntregasModule {}
 