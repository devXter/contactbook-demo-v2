import { Contact } from '../entities/contact.entity';

export const CONTACT_REPOSITORY = Symbol('CONTACT_REPOSITORY');

export interface ContactRepository {
  findAll(): Contact[];
  findById(id: string): Contact | undefined;
  save(contact: Contact): Contact;
  update(contact: Contact): Contact;
  delete(id: string): void;
}
