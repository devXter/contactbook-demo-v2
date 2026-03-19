import { Injectable } from '@nestjs/common';
import { Contact } from '../../domain/entities/contact.entity';
import { ContactRepository } from '../../domain/ports/contact.repository';

@Injectable()
export class InMemoryContactRepository implements ContactRepository {
  private contacts: Contact[] = [];

  findAll(): Contact[] {
    return [...this.contacts];
  }

  findById(id: string): Contact | undefined {
    return this.contacts.find((c) => c.id === id);
  }

  save(contact: Contact): Contact {
    this.contacts.push(contact);
    return contact;
  }

  update(contact: Contact): Contact {
    const index = this.contacts.findIndex((c) => c.id === contact.id);
    this.contacts[index] = contact;
    return contact;
  }

  delete(id: string): void {
    this.contacts = this.contacts.filter((c) => c.id !== id);
  }
}
