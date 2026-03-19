import { ContactsService } from './contacts.service';
import { Contact } from '../../domain/entities/contact.entity';
import { ContactNotFoundError } from '../../domain/errors/contact-not-found.error';
import { FakeContactRepository } from './__fakes__/fake-contact.repository';

describe('ContactsService - create', () => {
  it('should_create_contact_with_provided_fields', () => {
    // Arrange
    const repo = new FakeContactRepository();
    const service = new ContactsService(repo);

    // Act
    const result = service.create({ name: 'Ada', email: 'ada@example.com', phone: '555-0001' });

    // Assert
    expect(result.name).toBe('Ada');
    expect(result.email).toBe('ada@example.com');
    expect(result.phone).toBe('555-0001');
  });

  it('should_assign_unique_id_to_each_created_contact', () => {
    // Arrange
    const repo = new FakeContactRepository();
    const service = new ContactsService(repo);

    // Act
    const first = service.create({ name: 'Ada', email: 'ada@example.com', phone: '555-0001' });
    const second = service.create({ name: 'Alan', email: 'alan@example.com', phone: '555-0002' });

    // Assert
    expect(first.id).toBeTruthy();
    expect(second.id).toBeTruthy();
    expect(first.id).not.toBe(second.id);
  });

  it('should_persist_contact_in_repository_when_created', () => {
    // Arrange
    const repo = new FakeContactRepository();
    const service = new ContactsService(repo);

    // Act
    const created = service.create({ name: 'Ada', email: 'ada@example.com', phone: '555-0001' });

    // Assert
    expect(service.findAll()).toContainEqual(created);
  });
});

describe('ContactsService - update', () => {
  it('should_update_all_fields_when_full_data_provided', () => {
    // Arrange
    const repo = new FakeContactRepository();
    const service = new ContactsService(repo);
    const contact = new Contact('1', 'Ada', 'ada@example.com', '555-0001', new Date());
    repo.save(contact);

    // Act
    const result = service.update('1', { name: 'Alan', email: 'alan@example.com', phone: '555-0002' });

    // Assert
    expect(result.name).toBe('Alan');
    expect(result.email).toBe('alan@example.com');
    expect(result.phone).toBe('555-0002');
  });

  it('should_preserve_unchanged_fields_when_partial_data_provided', () => {
    // Arrange
    const repo = new FakeContactRepository();
    const service = new ContactsService(repo);
    const contact = new Contact('1', 'Ada', 'ada@example.com', '555-0001', new Date());
    repo.save(contact);

    // Act
    const result = service.update('1', { phone: '555-9999' });

    // Assert
    expect(result.name).toBe('Ada');
    expect(result.email).toBe('ada@example.com');
    expect(result.phone).toBe('555-9999');
  });

  it('should_throw_contact_not_found_error_when_updating_nonexistent_contact', () => {
    // Arrange
    const repo = new FakeContactRepository();
    const service = new ContactsService(repo);

    // Act & Assert
    expect(() => service.update('non-existent', { name: 'New Name' })).toThrow(ContactNotFoundError);
  });
});

describe('ContactsService - delete', () => {
  it('should_remove_contact_from_repository_when_id_exists', () => {
    // Arrange
    const repo = new FakeContactRepository();
    const service = new ContactsService(repo);
    const contact = new Contact('1', 'Ada', 'ada@example.com', '555-0001', new Date());
    repo.save(contact);

    // Act
    service.delete('1');

    // Assert
    expect(service.findAll()).toHaveLength(0);
  });

  it('should_throw_contact_not_found_error_when_deleting_nonexistent_contact', () => {
    // Arrange
    const repo = new FakeContactRepository();
    const service = new ContactsService(repo);

    // Act & Assert
    expect(() => service.delete('non-existent')).toThrow(ContactNotFoundError);
  });
});
