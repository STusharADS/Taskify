import React, { useEffect, useState } from 'react';
import { fetchNotes, createNote, updateNote, deleteNote } from '../utils/api';

const Dashboard = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editId, setEditId] = useState(null);
  const token = localStorage.getItem('token');

  const loadNotes = async () => {
    setLoading(true);
    setError('');
    const res = await fetchNotes(token);
    if (res.success === false) {
      setError(res.message || 'Failed to fetch notes');
      setNotes([]);
    } else {
      setNotes(res.notes || res);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadNotes();
    // eslint-disable-next-line
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !content) return;
    if (editId) {
      await updateNote(editId, { title, content }, token);
    } else {
      await createNote({ title, content }, token);
    }
    setTitle('');
    setContent('');
    setEditId(null);
    loadNotes();
  };

  const handleEdit = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditId(note._id);
  };

  const handleDelete = async (id) => {
    await deleteNote(id, token);
    loadNotes();
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Notes Vault</h1>
        <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded">Logout</button>
      </div>
      <form onSubmit={handleSubmit} className="mb-8 bg-white p-4 rounded shadow-md max-w-xl mx-auto">
        <h2 className="text-xl font-semibold mb-4">{editId ? 'Edit Note' : 'Add Note'}</h2>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="w-full mb-2 p-2 border rounded"
          required
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={e => setContent(e.target.value)}
          className="w-full mb-2 p-2 border rounded"
          rows={3}
          required
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          {editId ? 'Update Note' : 'Add Note'}
        </button>
        {editId && (
          <button type="button" onClick={() => { setEditId(null); setTitle(''); setContent(''); }} className="ml-2 px-4 py-2 rounded border">Cancel</button>
        )}
      </form>
      {loading ? (
        <div className="text-center">Loading...</div>
      ) : error ? (
        <div className="text-center text-red-500">{error}</div>
      ) : (
        <div className="grid gap-4 max-w-3xl mx-auto">
          {notes.length === 0 ? (
            <div className="text-center text-gray-500">No notes found.</div>
          ) : (
            notes.map(note => (
              <div key={note._id} className="bg-white p-4 rounded shadow flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg">{note.title}</h3>
                  <p className="text-gray-700 whitespace-pre-line">{note.content}</p>
                </div>
                <div className="flex flex-col gap-2 ml-4">
                  <button onClick={() => handleEdit(note)} className="bg-yellow-400 text-white px-3 py-1 rounded">Edit</button>
                  <button onClick={() => handleDelete(note._id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
