
import React from 'react';
import { type Note } from '../types';

interface NoteEditorProps {
  activeNote: Note | null;
  onUpdateNote: (note: Note) => void;
}

export const NoteEditor: React.FC<NoteEditorProps> = ({ activeNote, onUpdateNote }) => {

  if (!activeNote) {
    return (
      <div className="flex-grow flex items-center justify-center bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400">
        <div className="text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h2 className="mt-2 text-lg font-medium">یک یادداشت را انتخاب کنید</h2>
            <p className="mt-1 text-sm">یا یک یادداشت جدید برای شروع بنویسید.</p>
        </div>
      </div>
    );
  }

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdateNote({ ...activeNote, title: e.target.value });
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onUpdateNote({ ...activeNote, content: e.target.value });
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-900">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <input
          type="text"
          value={activeNote.title}
          onChange={handleTitleChange}
          placeholder="عنوان"
          className="w-full text-2xl font-bold bg-transparent focus:outline-none p-2 text-gray-900 dark:text-gray-50"
        />
      </div>
      <textarea
        value={activeNote.content}
        onChange={handleContentChange}
        placeholder="یادداشت خود را اینجا بنویسید..."
        className="flex-grow w-full bg-transparent focus:outline-none p-6 text-lg leading-relaxed resize-none text-gray-800 dark:text-gray-200"
      />
    </div>
  );
};
