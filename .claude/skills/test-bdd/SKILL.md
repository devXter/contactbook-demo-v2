# Skill: test-bdd

Generate BDD-style unit tests following team conventions.

## Metadata

- **name**: test-bdd
- **description**: Generate BDD-style unit tests following team conventions
- **argument-hint**: <service-or-component-name>
- **allowed-tools**: Bash(npm:_), Bash(npx:_), Read, Grep, Glob, Write

## Instructions

You are generating BDD-style unit tests for `$ARGUMENT`. Follow every rule below without exception.

### 1. Locate the target

Use Glob and Grep to find the file for `$ARGUMENT`. Read it fully before writing a single line of test.

### 2. Naming convention

Every test must follow:

```
should_[expected_result]_when_[condition]
```

Examples:

- `should_return_contact_when_id_exists`
- `should_throw_when_contact_not_found`
- `should_return_empty_array_when_no_contacts`

### 3. File limits

- **Maximum 10 tests per file.** If more are needed, split into multiple `*.spec.ts` files by concern (e.g. `contacts.service.create.spec.ts`, `contacts.service.find.spec.ts`).

### 4. Test doubles — fakes only

- **NEVER use `jest.mock()`, `jest.spyOn()`, or any mocking library.**
- Create hand-rolled fakes that implement the port interfaces from `domain/ports/`.
- Fakes live at the top of the spec file (or in a `__fakes__/` sibling folder if reused across files).

Backend fake example:

```ts
class FakeContactRepository implements ContactRepository {
  private contacts: Contact[] = [];

  async save(contact: Contact): Promise<void> {
    this.contacts.push(contact);
  }

  async findById(id: string): Promise<Contact | null> {
    return this.contacts.find((c) => c.id === id) ?? null;
  }

  async findAll(): Promise<Contact[]> {
    return [...this.contacts];
  }
}
```

### 5. AAA pattern

Every test must have exactly three clearly separated blocks:

```ts
it('should_return_contact_when_id_exists', async () => {
  // Arrange
  const repo = new FakeContactRepository();
  const service = new ContactsService(repo);
  const contact = new Contact('1', 'Ada', 'ada@example.com');
  await repo.save(contact);

  // Act
  const result = await service.findById('1');

  // Assert
  expect(result).toEqual(contact);
});
```

### 6. Test independence

- No shared state between tests (`beforeEach` may only instantiate fakes, never mutate them).
- Each test sets up its own data in the Arrange block.

### 7. Edge cases to cover

Always include tests for:

- `null` / `undefined` inputs
- Empty collections (`[]`)
- Not found scenarios
- Duplicate entries
- Boundary values where applicable

### 8. Frontend tests (React components)

- Use **React Testing Library** (`@testing-library/react`).
- Test user interactions, not implementation details.
- Query by role, label, or text — never by CSS class or component name.

```ts
it('should_show_contact_name_when_contact_is_loaded', async () => {
  // Arrange
  render(<ContactCard contact={{ id: '1', name: 'Ada', email: 'ada@example.com' }} />);

  // Act & Assert
  expect(screen.getByText('Ada')).toBeInTheDocument();
});
```

### 9. Run tests to verify

After writing the spec file, always run:

```bash
cd backend && npx jest <path-to-spec-file> --no-coverage
```

or for frontend:

```bash
cd frontend && npx vitest run <path-to-spec-file>
```

Fix any failures before considering the task done.

### 10. Output summary

After all tests pass, report:

- File(s) created
- Number of tests written
- Which edge cases are covered
