import { Module } from '@nestjs/common';
import { ContactsService } from './contacts.service';
import { ContactsController } from './contacts.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Contact, RolesSchema } from './entities/contact.entity';

@Module({
  controllers: [ContactsController],
  providers: [ContactsService],
  imports: [
    MongooseModule.forFeature([
      {
        name: Contact.name,
        schema: RolesSchema,
      },
    ])
  ]
})
export class ContactsModule {}
