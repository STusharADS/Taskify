import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    
    default: "",
  },
  isDone: {
    type: Boolean,
    default: false,
 
  },
} , {timestamps: true});

const Task = mongoose.model("Task", taskSchema);
export default Task ;