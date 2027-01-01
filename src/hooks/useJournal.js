import { useState, useEffect } from "react";

function useJournal() {
  const [entries, setEntries] = useState(() => {
    const savedEntries = localStorage.getItem("devjournal-entries");

    return savedEntries ? JSON.parse(savedEntries) : [];
  });

  useEffect(() => {
    localStorage.setItem("devjournal-entries", JSON.stringify(entries));
  }, [entries]);

  function addEntry(entry) {
    const newEntry = {
      ...entry,
      id: crypto.randomUUID(),
      createAt: new Date().toISOString(),
      UpdatedAt: new Date().toISOString(),
    };

    setEntries((currentEntries) => [...currentEntries, newEntry]);
  }

  function updateEntry(id, updatedData) {
    setEntries((currentEntries) =>
      currentEntries.map((entry) =>
        entry.id === id
          ? {
              ...entry,
              ...updatedData,
              UpdatedAt: new Date().toISOString(),
            }
          : entry,
      ),
    );
  }

  function deleteEntry(id) {
    setEntries((currentEntries) =>
      currentEntries.filter((entry) => entry.id !== id),
    );
  }

  return {
    entries,
    addEntry,
    updateEntry,
    deleteEntry,
  };
}

export default useJournal;
