import { Injectable, Inject } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { Contact } from '../../domain/entities/contact.entity';
import { ContactNotFoundError } from '../../domain/errors/contact-not-found.error';
import {
  type ContactRepository,
  CONTACT_REPOSITORY,
} from '../../domain/ports/contact.repository';
import {
  type IContactsService,
  type CreateContactData,
  type UpdateContactData,
} from '../../domain/ports/contacts.service.port';

@Injectable()
export class ContactsService implements IContactsService {
  constructor(
    @Inject(CONTACT_REPOSITORY)
    private readonly repo: ContactRepository,
  ) {}

  findAll(): Contact[] {
    return this.repo.findAll().sort((a, b) => Number(b.isFavorite) - Number(a.isFavorite));
  }

  findById(id: string): Contact {
    const contact = this.repo.findById(id);
    if (!contact) throw new ContactNotFoundError(id);
    return contact;
  }

  create(data: CreateContactData): Contact {
    return this.repo.save(
      new Contact(uuid(), data.name, data.email, data.phone, new Date(), false),
    );
  }

  update(id: string, data: UpdateContactData): Contact {
    const existing = this.findById(id);
    return this.repo.update(
      new Contact(
        existing.id,
        data.name ?? existing.name,
        data.email ?? existing.email,
        data.phone ?? existing.phone,
        existing.createdAt,
        existing.isFavorite,
      ),
    );
  }

  delete(id: string): void {
    this.findById(id);
    this.repo.delete(id);
  }

  toggleFavorite(id: string): Contact {
    const existing = this.findById(id);
    return this.repo.update(
      new Contact(existing.id, existing.name, existing.email, existing.phone, existing.createdAt, !existing.isFavorite),
    );
  }
}
