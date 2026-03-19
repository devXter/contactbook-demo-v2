import { useEffect, useState } from 'react';
import type { Contact } from './types/contact';
import { getContacts, deleteContact, toggleFavorite } from './api/contacts';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';

export default function App() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getContacts()
      .then((data) => {
        if (!cancelled) setContacts(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Error al cargar contactos');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  function handleAdd(contact: Contact) {
    setContacts((prev) => [contact, ...prev]);
  }

  async function handleDelete(id: string) {
    try {
      await deleteContact(id);
      setContacts((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al eliminar contacto');
    }
  }

  async function handleToggleFavorite(id: string) {
    try {
      const updated = await toggleFavorite(id);
      setContacts((prev) =>
        prev
          .map((c) => (c.id === id ? updated : c))
          .sort((a, b) => Number(b.isFavorite) - Number(a.isFavorite)),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al actualizar favorito');
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">ContactBook</h1>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 flex items-center justify-between gap-4">
            <span>{error}</span>
            <button
              onClick={() => setError(null)}
              className="shrink-0 font-medium underline hover:no-underline"
            >
              Cerrar
            </button>
          </div>
        )}

        <ContactForm onAdd={handleAdd} />
        <ContactList contacts={contacts} onDelete={handleDelete} onToggleFavorite={handleToggleFavorite} loading={loading} />
      </div>
    </div>
  );
}
