import { useEffect, useState } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";

function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  const startEdit = (note) => {
    setEditingId(note.id);
    setEditTitle(note.name);
    setEditDescription(note.description);
  };

  const fetchNotes = async () => {
    try {
      const res = await api.get("/api/notes/");
      setNotes(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const createNote = async () => {
    try {
      await api.post("/api/notes/", {
        name: title,
        description,
      });

      setTitle("");
      setDescription("");
      fetchNotes();
    } catch {
      console.log("Create failed");
    }
  };

  const updateNote = async () => {
    try {
      await api.patch(`/api/notes/${editingId}/`, {
        name: editTitle,
        description: editDescription,
      });

      setEditingId(null);
      fetchNotes();
    } catch {
      console.log("Update failed");
    }
  };

  const deleteNote = async (id) => {
    try {
      await api.delete(`/api/notes/${id}/`);
      fetchNotes();
    } catch {
      console.log("Delete failed");
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 px-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-semibold">Dashboard</h2>
      </div>

      {/* Create Note */}
      <div className="border p-4 rounded-lg shadow mb-8">
        <h3 className="text-xl font-semibold mb-4">Create Note</h3>

        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border px-3 py-2 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border px-3 py-2 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={createNote}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Create
        </button>
      </div>

      {/* Notes List */}
      <h3 className="text-2xl font-semibold mb-4">Notes</h3>

      <div className="space-y-4">
        {notes.map((note) => (
          <div key={note.id} className="border p-4 rounded-lg shadow-sm">
            <p className="mb-3">
              <span className="font-semibold">{note.name}</span> —{" "}
              {note.description}
            </p>

            {editingId === note.id ? (
              <div className="space-y-2">
                <input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                  onClick={updateNote}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
                >
                  Save
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(note)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteNote(note.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
