import type { Contact } from '../types/contact';

interface ContactListProps {
  contacts: Contact[];
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  loading: boolean;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-xl shadow p-4 animate-pulse">
      <div className="h-4 bg-gray-200 rounded w-1/3 mb-2" />
      <div className="h-3 bg-gray-100 rounded w-1/2 mb-1" />
      <div className="h-3 bg-gray-100 rounded w-1/4" />
    </div>
  );
}

export default function ContactList({ contacts, onDelete, onToggleFavorite, loading }: ContactListProps) {
  if (loading) {
    return (
      <div className="flex flex-col gap-3">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  if (contacts.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-8 text-center text-gray-400">
        <p className="text-4xl mb-2">📋</p>
        <p className="text-sm">No hay contactos todavia. Agrega el primero.</p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {contacts.map((contact) => (
        <li
          key={contact.id}
          className="bg-white rounded-xl shadow p-4 flex items-start justify-between gap-4 hover:shadow-md transition-shadow"
        >
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <p className="font-semibold text-gray-800 truncate">{contact.name}</p>
              {contact.isFavorite && (
                <span className="text-yellow-400 text-sm">★</span>
              )}
            </div>
            <p className="text-sm text-gray-500 truncate">{contact.email}</p>
            <p className="text-sm text-gray-500">{contact.phone}</p>
            <p className="text-xs text-gray-400 mt-1">{formatDate(contact.createdAt)}</p>
          </div>
          <div className="shrink-0 flex items-center gap-2">
            <button
              onClick={() => onToggleFavorite(contact.id)}
              title={contact.isFavorite ? 'Quitar de favoritos' : 'Marcar como favorito'}
              className={`rounded-md px-2 py-1.5 text-lg leading-none transition focus:outline-none focus:ring-2 focus:ring-yellow-300 ${
                contact.isFavorite
                  ? 'text-yellow-400 hover:text-yellow-500'
                  : 'text-gray-300 hover:text-yellow-400'
              }`}
            >
              ★
            </button>
            <button
              onClick={() => onDelete(contact.id)}
              className="rounded-md px-3 py-1.5 text-xs font-medium text-red-600 border border-red-200 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-200 transition"
            >
              Eliminar
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
