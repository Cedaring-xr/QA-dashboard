import { useState, useEffect } from 'react';

interface AdditionalNotesProps {
  projectId: string;
}

export function AdditionalNotes({ projectId }: AdditionalNotesProps) {
  const [notes, setNotes] = useState<string[]>([]);
  const [currentNote, setCurrentNote] = useState('');

  // Load notes from localStorage on mount and when project changes
  useEffect(() => {
    const storageKey = `notes-${projectId}`;
    const savedNotes = localStorage.getItem(storageKey);
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    } else {
      setNotes([]);
    }
  }, [projectId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentNote.trim()) {
      const newNotes = [...notes, currentNote.trim()];
      setNotes(newNotes);

      // Save to localStorage
      const storageKey = `notes-${projectId}`;
      localStorage.setItem(storageKey, JSON.stringify(newNotes));

      setCurrentNote('');
    }
  };

  const handleDelete = (index: number) => {
    const newNotes = notes.filter((_, i) => i !== index);
    setNotes(newNotes);

    // Update localStorage
    const storageKey = `notes-${projectId}`;
    localStorage.setItem(storageKey, JSON.stringify(newNotes));
  };

  return (
    <div className="additional-notes">
      <h2>Additional Notes</h2>
      <form onSubmit={handleSubmit} className="notes-form">
        <textarea
          value={currentNote}
          onChange={(e) => setCurrentNote(e.target.value)}
          placeholder="Add notes about this project..."
          className="notes-input"
          rows={3}
        />
        <button type="submit" className="notes-submit-btn">
          Add Note
        </button>
      </form>

      {notes.length > 0 && (
        <ul className="notes-list">
          {notes.map((note, index) => (
            <li key={index} className="note-item">
              <span className="note-text">{note}</span>
              <button
                onClick={() => handleDelete(index)}
                className="note-delete-btn"
                title="Delete note"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
