import { Module } from '@nestjs/common';
import { LeadsService } from './leads.service';
import { LeadsController } from './leads.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Lead, RolesSchema } from './entities/lead.entity';

@Module({
  controllers: [LeadsController],
  providers: [LeadsService],
  imports: [
    MongooseModule.forFeature([
      {
        name: Lead.name,
        schema: RolesSchema,
      },
    ])
  ]
})
export class LeadsModule {}
