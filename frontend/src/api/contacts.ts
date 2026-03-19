import type { Contact } from '../types/contact';

const BASE_URL = 'http://localhost:3000/contacts';

export async function getContacts(): Promise<Contact[]> {
  const response = await fetch(BASE_URL);
  if (!response.ok) {
    throw new Error(`Failed to fetch contacts: ${response.statusText}`);
  }
  return response.json() as Promise<Contact[]>;
}

export async function createContact(data: {
  name: string;
  email: string;
  phone: string;
}): Promise<Contact> {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error(`Failed to create contact: ${response.statusText}`);
  }
  return response.json() as Promise<Contact>;
}

export async function deleteContact(id: string): Promise<void> {
  const response = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
  if (!response.ok) {
    throw new Error(`Failed to delete contact: ${response.statusText}`);
  }
}

export async function toggleFavorite(id: string): Promise<Contact> {
  const response = await fetch(`${BASE_URL}/${id}/favorite`, { method: 'PATCH' });
  if (!response.ok) {
    throw new Error(`Failed to toggle favorite: ${response.statusText}`);
  }
  return response.json() as Promise<Contact>;
}
