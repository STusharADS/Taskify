// src/utils/api.js
// Utility for communicating with the backend server


// Use Vite environment variable for API URL with fallback to localhost:8000
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

// Helper to handle fetch responses: return JSON for OK, otherwise throw an Error with status and message
async function handleResponse(res) {
  const text = await res.text();
  let payload = null;
  try {
    payload = text ? JSON.parse(text) : null;
  } catch (e) {
    // Not JSON
    payload = text;
  }

  if (!res.ok) {
    const err = new Error(payload && payload.message ? payload.message : `Request failed with status ${res.status}`);
    err.status = res.status;
    err.payload = payload;
    throw err;
  }

  return payload;
}

export const registerUser = async (userData) => {
  const res = await fetch(`${API_BASE_URL}/api/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  return handleResponse(res);
};

export const loginUser = async (userData) => {
  const res = await fetch(`${API_BASE_URL}/api/auth/signin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  return handleResponse(res);
};

export const fetchNotes = async (token) => {
  const res = await fetch(`${API_BASE_URL}/api/notes/getnotes`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(res);
};

export const createNote = async (note, token) => {
  const res = await fetch(`${API_BASE_URL}/api/notes/savenotes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(note),
  });
  return handleResponse(res);
};

export const updateNote = async (id, note, token) => {
  const res = await fetch(`${API_BASE_URL}/api/notes/updatenotes/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(note),
  });
  return handleResponse(res);
};

export const deleteNote = async (id, token) => {
  const res = await fetch(`${API_BASE_URL}/api/notes/deletenotes/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(res);
};
