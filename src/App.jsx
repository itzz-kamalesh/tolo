import React, { useEffect, useState } from "react";

function App() {
  // Local Storage Load
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes
      ? JSON.parse(savedNotes)
      : [
          {
            title: "🚀 React Project",
            content: "Build futuristic UI",
            completed: false,
            date: new Date().toLocaleDateString(),
          },
        ];
  });

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");

  const [editIndex, setEditIndex] = useState(-1);
  const [viewNote, setViewNote] = useState(null);

  // Save to Local Storage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Add Note
  const addNote = () => {
    if (!title || !content) return;

    const newNote = {
      title,
      content,
      completed: false,
      date: new Date().toLocaleDateString(),
    };

    setNotes([newNote, ...notes]);
    setTitle("");
    setContent("");
  };

  // Delete Note
  const deleteNote = (index) => {
    const updated = notes.filter((_, i) => i !== index);
    setNotes(updated);
  };

  // Edit Note
  const editNote = (index) => {
    setTitle(notes[index].title);
    setContent(notes[index].content);
    setEditIndex(index);
  };

  // Update Note
  const updateNote = () => {
    const updated = [...notes];

    updated[editIndex] = {
      ...updated[editIndex],
      title,
      content,
    };

    setNotes(updated);

    setTitle("");
    setContent("");
    setEditIndex(-1);
  };

  // Complete Note
  const toggleComplete = (index) => {
    const updated = [...notes];

    updated[index].completed =
      !updated[index].completed;

    setNotes(updated);
  };

  // Filter Notes
  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      {/* Background Effects */}
      <div style={styles.glow1}></div>
      <div style={styles.glow2}></div>

      <div style={styles.app}>
        {/* Sidebar */}
        <div style={styles.sidebar}>
          <h1 style={styles.logo}>📝 NeoNotes</h1>

          <div style={styles.statsBox}>
            <h2>{notes.length}</h2>
            <p>Total Notes</p>
          </div>

          <div style={styles.statsBox}>
            <h2>
              {
                notes.filter((n) => n.completed)
                  .length
              }
            </h2>
            <p>Completed</p>
          </div>
        </div>

        {/* Main */}
        <div style={styles.main}>
          {/* Header */}
          <div style={styles.header}>
            <h2 style={styles.heading}>
              ✨ Smart Notes Dashboard
            </h2>

            <input
              type="text"
              placeholder="🔍 Search notes..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              style={styles.search}
            />
          </div>

          {/* Create Note */}
          <div style={styles.noteEditor}>
            <input
              type="text"
              placeholder="Note Title..."
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              style={styles.titleInput}
            />

            <textarea
              placeholder="Write your note here..."
              value={content}
              onChange={(e) =>
                setContent(e.target.value)
              }
              style={styles.textarea}
            ></textarea>

            {editIndex >= 0 ? (
              <button
                onClick={updateNote}
                style={styles.updateBtn}
              >
                Update Note
              </button>
            ) : (
              <button
                onClick={addNote}
                style={styles.addBtn}
              >
                Save Note
              </button>
            )}
          </div>

          {/* Notes List */}
          <div style={styles.notesGrid}>
            {filteredNotes.map((note, index) => (
              <div
                key={index}
                style={{
                  ...styles.noteCard,
                  opacity: note.completed
                    ? 0.7
                    : 1,
                }}
              >
                <div>
                  <h3
                    style={{
                      ...styles.noteTitle,
                      textDecoration:
                        note.completed
                          ? "line-through"
                          : "none",
                    }}
                  >
                    {note.title}
                  </h3>

                  <p style={styles.noteContent}>
                    {note.content.slice(0, 80)}...
                  </p>

                  <small style={styles.date}>
                    📅 {note.date}
                  </small>
                </div>

                {/* Actions */}
                <div style={styles.actions}>
                  <button
                    style={styles.viewBtn}
                    onClick={() =>
                      setViewNote(note)
                    }
                  >
                    👁️
                  </button>

                  <button
                    style={styles.editBtn}
                    onClick={() =>
                      editNote(index)
                    }
                  >
                    ✏️
                  </button>

                  <button
                    style={styles.completeBtn}
                    onClick={() =>
                      toggleComplete(index)
                    }
                  >
                    ✅
                  </button>

                  <button
                    style={styles.deleteBtn}
                    onClick={() =>
                      deleteNote(index)
                    }
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* View Modal */}
      {viewNote && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h2>{viewNote.title}</h2>

            <p style={styles.modalText}>
              {viewNote.content}
            </p>

            <button
              onClick={() =>
                setViewNote(null)
              }
              style={styles.closeBtn}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg,#020617,#0f172a,#111827)",
    position: "relative",
    overflow: "hidden",
    fontFamily: "Poppins, sans-serif",
    padding: "20px",
  },

  glow1: {
    position: "absolute",
    width: "350px",
    height: "350px",
    background: "#7c3aed",
    filter: "blur(140px)",
    borderRadius: "50%",
    top: "-100px",
    left: "-100px",
    opacity: 0.5,
  },

  glow2: {
    position: "absolute",
    width: "350px",
    height: "350px",
    background: "#06b6d4",
    filter: "blur(140px)",
    borderRadius: "50%",
    bottom: "-100px",
    right: "-100px",
    opacity: 0.4,
  },

  app: {
    display: "flex",
    gap: "25px",
    position: "relative",
    zIndex: 2,
  },

  sidebar: {
    width: "260px",
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(20px)",
    padding: "25px",
    borderRadius: "30px",
    color: "#fff",
    height: "90vh",
  },

  logo: {
    marginBottom: "30px",
  },

  statsBox: {
    background: "rgba(255,255,255,0.08)",
    padding: "20px",
    borderRadius: "20px",
    marginBottom: "20px",
    textAlign: "center",
  },

  main: {
    flex: 1,
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px",
  },

  heading: {
    color: "#fff",
  },

  search: {
    padding: "14px",
    borderRadius: "15px",
    border: "none",
    width: "250px",
    background: "rgba(255,255,255,0.08)",
    color: "#fff",
  },

  noteEditor: {
    background: "rgba(255,255,255,0.08)",
    padding: "25px",
    borderRadius: "25px",
    backdropFilter: "blur(20px)",
    marginBottom: "25px",
  },

  titleInput: {
    width: "100%",
    padding: "16px",
    borderRadius: "15px",
    border: "none",
    marginBottom: "15px",
    background: "rgba(255,255,255,0.08)",
    color: "#fff",
    fontSize: "18px",
  },

  textarea: {
    width: "100%",
    height: "120px",
    padding: "16px",
    borderRadius: "15px",
    border: "none",
    resize: "none",
    background: "rgba(255,255,255,0.08)",
    color: "#fff",
    marginBottom: "15px",
    fontSize: "15px",
  },

  addBtn: {
    padding: "15px 25px",
    border: "none",
    borderRadius: "15px",
    background:
      "linear-gradient(135deg,#8b5cf6,#06b6d4)",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
  },

  updateBtn: {
    padding: "15px 25px",
    border: "none",
    borderRadius: "15px",
    background:
      "linear-gradient(135deg,#22c55e,#14b8a6)",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
  },

  notesGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fill,minmax(280px,1fr))",
    gap: "20px",
  },

  noteCard: {
    background: "rgba(255,255,255,0.08)",
    padding: "22px",
    borderRadius: "25px",
    backdropFilter: "blur(15px)",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    transition: "0.3s",
  },

  noteTitle: {
    marginBottom: "10px",
  },

  noteContent: {
    color: "#cbd5e1",
    lineHeight: "1.5",
  },

  date: {
    color: "#94a3b8",
  },

  actions: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "20px",
  },

  viewBtn: {
    background: "#3b82f6",
    border: "none",
    padding: "10px",
    borderRadius: "12px",
    cursor: "pointer",
  },

  editBtn: {
    background: "#f59e0b",
    border: "none",
    padding: "10px",
    borderRadius: "12px",
    cursor: "pointer",
  },

  completeBtn: {
    background: "#22c55e",
    border: "none",
    padding: "10px",
    borderRadius: "12px",
    cursor: "pointer",
  },

  deleteBtn: {
    background: "#ef4444",
    border: "none",
    padding: "10px",
    borderRadius: "12px",
    cursor: "pointer",
  },

  modalOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },

  modal: {
    width: "500px",
    background: "#111827",
    padding: "30px",
    borderRadius: "25px",
    color: "#fff",
  },

  modalText: {
    marginTop: "20px",
    lineHeight: "1.8",
  },

  closeBtn: {
    marginTop: "20px",
    padding: "12px 20px",
    border: "none",
    borderRadius: "12px",
    background: "#ef4444",
    color: "#fff",
    cursor: "pointer",
  },
};

export default App;