import { ContactsService } from './contacts.service';
import { Contact } from '../../domain/entities/contact.entity';
import { ContactNotFoundError } from '../../domain/errors/contact-not-found.error';
import { FakeContactRepository } from './__fakes__/fake-contact.repository';

describe('ContactsService - find', () => {
  it('should_return_empty_array_when_no_contacts', () => {
    // Arrange
    const repo = new FakeContactRepository();
    const service = new ContactsService(repo);

    // Act
    const result = service.findAll();

    // Assert
    expect(result).toEqual([]);
  });

  it('should_return_all_contacts_when_contacts_exist', () => {
    // Arrange
    const repo = new FakeContactRepository();
    const service = new ContactsService(repo);
    const contact1 = new Contact('1', 'Ada', 'ada@example.com', '555-0001', new Date());
    const contact2 = new Contact('2', 'Alan', 'alan@example.com', '555-0002', new Date());
    repo.save(contact1);
    repo.save(contact2);

    // Act
    const result = service.findAll();

    // Assert
    expect(result).toHaveLength(2);
    expect(result).toContainEqual(contact1);
    expect(result).toContainEqual(contact2);
  });

  it('should_return_contact_when_id_exists', () => {
    // Arrange
    const repo = new FakeContactRepository();
    const service = new ContactsService(repo);
    const contact = new Contact('1', 'Ada', 'ada@example.com', '555-0001', new Date());
    repo.save(contact);

    // Act
    const result = service.findById('1');

    // Assert
    expect(result).toEqual(contact);
  });

  it('should_throw_contact_not_found_error_when_id_does_not_exist', () => {
    // Arrange
    const repo = new FakeContactRepository();
    const service = new ContactsService(repo);

    // Act & Assert
    expect(() => service.findById('non-existent')).toThrow(ContactNotFoundError);
  });
});
