import { Module } from '@nestjs/common';
import { CallsService } from './calls.service';
import { CallsController } from './calls.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Call, RolesSchema } from './entities/call.entity';

@Module({
  controllers: [CallsController],
  providers: [CallsService],
  imports: [
    MongooseModule.forFeature([
      {
        name: Call.name,
        schema: RolesSchema,
      },
    ])
  ]
})
export class CallsModule {}
 