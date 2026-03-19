export class ContactNotFoundError extends Error {
  constructor(id: string) {
    super(`Contact with id "${id}" not found`);
    this.name = 'ContactNotFoundError';
  }
}
