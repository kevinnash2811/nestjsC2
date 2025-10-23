import { Module } from '@nestjs/common';
import { AosQuotesService } from './aosQuotes.service';
import { AosQuotesController } from './aosQuotes.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { AosQuote, RolesSchema } from './entities/aosQuote.entity';

@Module({
  controllers: [AosQuotesController],
  providers: [AosQuotesService],
  imports: [
    MongooseModule.forFeature([
      {
        name: AosQuote.name,
        schema: RolesSchema,
      },
    ])
  ]
})
export class AosQuotesModule {}
 