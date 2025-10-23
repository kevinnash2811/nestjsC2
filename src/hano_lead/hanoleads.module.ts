import { Module } from '@nestjs/common';
import { HanoLeadsService } from './hanoleads.service';
import { HanoLeadsController } from './hanoleads.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { HanoLead, RolesSchema } from './entities/hanolead.entity';

@Module({
  controllers: [HanoLeadsController],
  providers: [HanoLeadsService],
  imports: [
    MongooseModule.forFeature([
      {
        name: HanoLead.name,
        schema: RolesSchema,
      },
    ])
  ]
})
export class hanoLeadsModule {}
