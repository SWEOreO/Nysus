'use client'

import { useEffect, useState } from 'react';
import Notes from '@/components/EventPage/components/Notes';
import { getSharedNoteId } from './actions';

interface SharedNoteClientProps {
  type: string;
  token: string;
}

export default function SharedNoteClient({ type, token }: SharedNoteClientProps) {
  const [noteId, setNoteId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getSharedNoteId(type, token).then(result => {
      if ('error' in result) {
        setError(result.error);
      } else {
        setNoteId(result.noteId);
      }
    });
  }, [type, token]);

  if (error) return (
    <div className="h-screen bg-black text-white flex items-center justify-center">
      <div className="text-center p-8 max-w-md">
        <h1 className="text-2xl font-bold mb-4">Unable to Load Note</h1>
        <p className="text-gray-400 mb-6">{error}</p>
        <a 
          href="/"
          className="inline-block px-4 py-2 bg-white text-black rounded hover:bg-gray-200 transition-colors"
        >
          Return Home
        </a>
      </div>
    </div>
  );
  
  if (!noteId) return (
    <div className="h-screen bg-black text-white flex items-center justify-center">
      <div className="animate-pulse text-xl">Loading...</div>
    </div>
  );

  return (
    <div className="h-screen bg-black text-white">
      <Notes 
        initialNoteId={noteId} 
        readOnly={type === 'view'} 
        wsTokenType="share"
        wsTokenParams={{ noteId, access: type }}
      />
      
      {/* Add Tailwind Typography styles */}
      <style jsx global>{`
        .prose {
          color: white;
        }
        .prose h1 {
          color: white;
          font-size: 2em;
          font-weight: bold;
          margin-top: 0.5em;
          margin-bottom: 0.5em;
        }
        .prose h2 {
          color: white;
          font-size: 1.5em;
          font-weight: bold;
          margin-top: 0.5em;
          margin-bottom: 0.5em;
        }
        .prose h3 {
          color: white;
          font-size: 1.25em;
          font-weight: bold;
          margin-top: 0.5em;
          margin-bottom: 0.5em;
        }
        .prose ul {
          list-style-type: disc;
          padding-left: 1.5em;
          margin-top: 0.5em;
          margin-bottom: 0.5em;
        }
        .prose ol {
          list-style-type: decimal;
          padding-left: 1.5em;
          margin-top: 0.5em;
          margin-bottom: 0.5em;
        }
        .prose li {
          margin: 0.25em 0;
        }
        .prose p {
          margin: 0.75em 0;
        }
      `}</style>
    </div>
  );
} 