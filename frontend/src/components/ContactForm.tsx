import { useState } from 'react';
import type { Contact } from '../types/contact';
import { createContact } from '../api/contacts';

interface ContactFormProps {
  onAdd: (contact: Contact) => void;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
}

const INITIAL_STATE: FormState = { name: '', email: '', phone: '' };

export default function ContactForm({ onAdd }: ContactFormProps) {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const contact = await createContact(form);
      onAdd(contact);
      setForm(INITIAL_STATE);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al agregar contacto');
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    'w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition';

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 mb-6">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">Nuevo contacto</h2>

      {error && (
        <p className="mb-4 rounded-md bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3">
        <input
          type="text"
          name="name"
          placeholder="Nombre"
          required
          value={form.name}
          onChange={handleChange}
          className={inputClass}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          value={form.email}
          onChange={handleChange}
          className={inputClass}
        />
        <input
          type="tel"
          name="phone"
          placeholder="Teléfono"
          required
          value={form.phone}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-4 w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300 disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        {loading ? 'Agregando...' : 'Agregar contacto'}
      </button>
    </form>
  );
}
