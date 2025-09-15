import Note from "../models/note.model.js";

const saveNotes = async (req, res) => {
    // userId is optional now — prefer authenticated userId if available
    const userId = req.userId || req.user || req.body.userId || null;
    const { title, content, tags } = req.body;

    try {
        if (!title || !content) {
            return res.status(400).json({ message: "Title and content are required" });
        }

        const newNote = new Note({ title, content, userId, tags: tags || [] });
        await newNote.save();
        res.status(201).json({ message: "Note saved successfully", note: newNote });
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error });
    }
};

const getNotes = async (req, res) => {
    // If route called as /getnotes/:id, return single note
    if (req.params && req.params.id) {
        try {
            const note = await Note.findById(req.params.id);
            if (!note) return res.status(404).json({ message: 'Note not found' });
            return res.status(200).json(note);
        } catch (error) {
            return res.status(500).json({ message: 'Internal server error', error });
        }
    }

    // Support fetching notes by authenticated user or by query: GET /api/notes?tag=work&userId=...
    const { tag } = req.query;
    const userId = req.userId || req.query.userId;

    try {
        const filter = {};
        if (userId) filter.userId = userId;
        if (tag) filter.tags = tag;

        const notes = await Note.find(filter).sort({ createdAt: -1 });
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error });
    }
};

const updateNotes = async (req, res) => {
    const { id } = req.params;
    const { title, content, tags } = req.body;

    try {
        if (!title && !content && !tags) {
            return res.status(400).json({ message: "At least one field (title, content or tags) is required" });
        }

        const update = {};
        if (title) update.title = title;
        if (content) update.content = content;
        if (tags) update.tags = tags;

        const updatedNote = await Note.findByIdAndUpdate(id, update, { new: true });
        if (!updatedNote) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json({ message: "Note updated successfully", note: updatedNote });
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error });
    }
};

const deleteNotes = async (req, res) => {
    const { id } = req.params;

    try {
        const deletedNote = await Note.findByIdAndDelete(id);
        if (!deletedNote) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json({ message: "Note deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error });
    }
};

export default { saveNotes, getNotes, updateNotes, deleteNotes };