import { Module } from '@nestjs/common';
import { OpportunitiesService } from './opportunities.service';
import { OpportunitiesController } from './opportunities.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Opportunitie, RolesSchema } from './entities/opportuniti.entity';

@Module({
  controllers: [OpportunitiesController],
  providers: [OpportunitiesService],
  imports: [
    MongooseModule.forFeature([
      {
        name: Opportunitie.name,
        schema: RolesSchema,
      },
    ])
  ]
})
export class OpportunitiesModule {}
 