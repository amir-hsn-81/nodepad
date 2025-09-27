
import React from 'react';
import { type Note } from '../types';

interface NoteListProps {
  notes: Note[];
  activeNoteId: string | null;
  onNewNote: () => void;
  onSelectNote: (id: string) => void;
  onDeleteNote: (id: string) => void;
}

const NoteItem: React.FC<{
  note: Note;
  isActive: boolean;
  onSelectNote: (id: string) => void;
  onDeleteNote: (id: string) => void;
}> = ({ note, isActive, onSelectNote, onDeleteNote }) => {
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('آیا از حذف این یادداشت مطمئن هستید؟')) {
      onDeleteNote(note.id);
    }
  };

  const formattedDate = new Date(note.lastModified).toLocaleString('fa-IR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div
      onClick={() => onSelectNote(note.id)}
      className={`p-4 rounded-lg cursor-pointer transition-all duration-200 ease-in-out border-r-4 ${
        isActive
          ? 'bg-blue-100 dark:bg-blue-900/50 border-blue-500'
          : 'bg-white dark:bg-gray-800 border-transparent hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:border-gray-300'
      }`}
    >
      <div className="flex justify-between items-start">
        <div className="flex-grow overflow-hidden pr-2">
            <h3 className="font-bold text-lg truncate text-gray-800 dark:text-gray-100">{note.title || 'یادداشت بدون عنوان'}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{formattedDate}</p>
        </div>
        <button
          onClick={handleDelete}
          className="text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors flex-shrink-0 p-2 -mr-2"
          aria-label="Delete note"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
};


export const NoteList: React.FC<NoteListProps> = ({ notes, activeNoteId, onNewNote, onSelectNote, onDeleteNote }) => {
  return (
    <aside className="w-1/3 max-w-sm h-screen bg-gray-50 dark:bg-gray-800/50 border-l border-gray-200 dark:border-gray-700 flex flex-col shadow-lg">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <button
          onClick={onNewNote}
          className="w-full bg-blue-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors flex items-center justify-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          یادداشت جدید
        </button>
      </div>
      <div className="flex-grow overflow-y-auto p-4 space-y-3">
        {notes.length > 0 ? (
          notes.map(note => (
            <NoteItem
              key={note.id}
              note={note}
              isActive={note.id === activeNoteId}
              onSelectNote={onSelectNote}
              onDeleteNote={onDeleteNote}
            />
          ))
        ) : (
          <div className="text-center text-gray-500 dark:text-gray-400 pt-10">
            <p>یادداشتی وجود ندارد.</p>
            <p className="mt-2 text-sm">برای شروع یک یادداشت جدید بسازید.</p>
          </div>
        )}
      </div>
    </aside>
  );
};
