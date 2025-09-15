import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
    title: {
        type: String, 
        required: true,
    },
    userId: {
        type: String,
        // optional: notes can be saved without an authenticated user
    },
    tags: {
        type: [String],
        default: []
    },
    content: {
        type: String,
        required: true,
    },
}, { timestamps: true })

const Note = mongoose.model("Note", noteSchema);

export default Note;