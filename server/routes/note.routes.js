import express from 'express';
import note from '../controllers/note.controller.js';
import isAuth from '../middlewares/isAuth.js';

const noteRouter = express.Router();

// Create a note (authenticated)
noteRouter.post('/savenotes', isAuth, note.saveNotes);

// Get notes by query: /api/notes?tag=work (public) or by authenticated user
noteRouter.get('/getnotes', note.getNotes);
// Backwards-compatible route (by id)
noteRouter.get('/getnotes/:id', note.getNotes);

// Update note (authenticated)
noteRouter.patch('/updatenotes/:id', isAuth, note.updateNotes);

// Delete note (authenticated)
noteRouter.delete('/deletenotes/:id', isAuth, note.deleteNotes);

export default noteRouter;