import { Module } from '@nestjs/common';
import { ContactsController } from './infrastructure/controllers/contacts.controller';
import { ContactsService } from './application/services/contacts.service';
import { InMemoryContactRepository } from './infrastructure/adapters/in-memory-contact.repository';
import { CONTACT_REPOSITORY } from './domain/ports/contact.repository';
import { CONTACTS_SERVICE } from './domain/ports/contacts.service.port';

@Module({
  controllers: [ContactsController],
  providers: [
    { provide: CONTACT_REPOSITORY, useClass: InMemoryContactRepository },
    { provide: CONTACTS_SERVICE, useClass: ContactsService },
  ],
})
export class ContactsModule {}
