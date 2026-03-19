import { ContactsService } from './contacts.service';
import { Contact } from '../../domain/entities/contact.entity';
import { ContactNotFoundError } from '../../domain/errors/contact-not-found.error';
import { FakeContactRepository } from './__fakes__/fake-contact.repository';

describe('ContactsService - toggleFavorite', () => {
  it('should_set_isFavorite_to_true_when_contact_is_not_favorite', () => {
    // Arrange
    const repo = new FakeContactRepository();
    const service = new ContactsService(repo);
    const contact = new Contact('1', 'Ada', 'ada@example.com', '555-0001', new Date(), false);
    repo.save(contact);

    // Act
    const result = service.toggleFavorite('1');

    // Assert
    expect(result.isFavorite).toBe(true);
  });

  it('should_set_isFavorite_to_false_when_contact_is_already_favorite', () => {
    // Arrange
    const repo = new FakeContactRepository();
    const service = new ContactsService(repo);
    const contact = new Contact('1', 'Ada', 'ada@example.com', '555-0001', new Date(), true);
    repo.save(contact);

    // Act
    const result = service.toggleFavorite('1');

    // Assert
    expect(result.isFavorite).toBe(false);
  });

  it('should_throw_contact_not_found_error_when_contact_does_not_exist', () => {
    // Arrange
    const repo = new FakeContactRepository();
    const service = new ContactsService(repo);

    // Act & Assert
    expect(() => service.toggleFavorite('non-existent')).toThrow(ContactNotFoundError);
  });

  it('should_preserve_all_other_fields_when_toggling_favorite', () => {
    // Arrange
    const repo = new FakeContactRepository();
    const service = new ContactsService(repo);
    const createdAt = new Date('2026-01-01');
    const contact = new Contact('1', 'Ada', 'ada@example.com', '555-0001', createdAt, false);
    repo.save(contact);

    // Act
    const result = service.toggleFavorite('1');

    // Assert
    expect(result.id).toBe('1');
    expect(result.name).toBe('Ada');
    expect(result.email).toBe('ada@example.com');
    expect(result.phone).toBe('555-0001');
    expect(result.createdAt).toBe(createdAt);
  });

  it('should_appear_first_in_findAll_when_marked_as_favorite', () => {
    // Arrange
    const repo = new FakeContactRepository();
    const service = new ContactsService(repo);
    const regular = new Contact('1', 'Alan', 'alan@example.com', '555-0001', new Date(), false);
    const toFavorite = new Contact('2', 'Ada', 'ada@example.com', '555-0002', new Date(), false);
    repo.save(regular);
    repo.save(toFavorite);

    // Act
    service.toggleFavorite('2');
    const result = service.findAll();

    // Assert
    expect(result[0].id).toBe('2');
    expect(result[0].isFavorite).toBe(true);
  });
});
