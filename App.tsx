
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { NoteList } from './components/NoteList';
import { NoteEditor } from './components/NoteEditor';
import { type Note } from './types';

const App: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>(() => {
    try {
      const savedNotes = localStorage.getItem('notes');
      return savedNotes ? JSON.parse(savedNotes) : [];
    } catch (error) {
      console.error("Error loading notes from localStorage", error);
      return [];
    }
  });

  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('notes', JSON.stringify(notes));
    } catch (error) {
      console.error("Error saving notes to localStorage", error);
    }
  }, [notes]);

  const handleNewNote = useCallback(() => {
    const newNote: Note = {
      id: crypto.randomUUID(),
      title: 'یادداشت جدید',
      content: '',
      lastModified: Date.now(),
    };
    setNotes(prevNotes => [newNote, ...prevNotes]);
    setActiveNoteId(newNote.id);
  }, []);

  const handleDeleteNote = useCallback((idToDelete: string) => {
    setNotes(prevNotes => prevNotes.filter(note => note.id !== idToDelete));
    if (activeNoteId === idToDelete) {
      setActiveNoteId(null);
    }
  }, [activeNoteId]);

  const handleUpdateNote = useCallback((updatedNote: Note) => {
    setNotes(prevNotes => {
      const noteIndex = prevNotes.findIndex(note => note.id === updatedNote.id);
      if (noteIndex === -1) return prevNotes;
      const newNotes = [...prevNotes];
      newNotes[noteIndex] = { ...updatedNote, lastModified: Date.now() };
      return newNotes;
    });
  }, []);

  const sortedNotes = useMemo(() => {
    return [...notes].sort((a, b) => b.lastModified - a.lastModified);
  }, [notes]);
  
  const activeNote = useMemo(() => {
    return notes.find(note => note.id === activeNoteId) || null;
  }, [notes, activeNoteId]);

  return (
    <div className="flex h-screen font-sans text-gray-800 dark:text-gray-200" dir="rtl">
      <NoteList
        notes={sortedNotes}
        activeNoteId={activeNoteId}
        onNewNote={handleNewNote}
        onSelectNote={setActiveNoteId}
        onDeleteNote={handleDeleteNote}
      />
      <main className="flex-grow flex flex-col h-screen">
        <NoteEditor
          key={activeNote?.id || 'empty'}
          activeNote={activeNote}
          onUpdateNote={handleUpdateNote}
        />
      </main>
    </div>
  );
};

export default App;
