import { Module } from '@nestjs/common';
import { MeetingsService } from './meetings.service';
import { MeetingsController } from './meetings.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Meeting, RolesSchema } from './entities/meeting.entity';

@Module({
  controllers: [MeetingsController],
  providers: [MeetingsService],
  imports: [
    MongooseModule.forFeature([
      {
        name: Meeting.name,
        schema: RolesSchema,
      },
    ])
  ]
})
export class MeetingsModule {}
 