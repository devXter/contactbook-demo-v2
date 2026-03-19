import { Contact } from '../entities/contact.entity';

export const CONTACTS_SERVICE = Symbol('CONTACTS_SERVICE');

export interface CreateContactData {
  name: string;
  email: string;
  phone: string;
}

export interface UpdateContactData {
  name?: string;
  email?: string;
  phone?: string;
}

export interface IContactsService {
  findAll(): Contact[];
  findById(id: string): Contact;
  create(data: CreateContactData): Contact;
  update(id: string, data: UpdateContactData): Contact;
  delete(id: string): void;
  toggleFavorite(id: string): Contact;
}
