// models/Conversation.js
import mongoose from "mongoose";

const ConversationSchema = new mongoose.Schema({
  user: String,
  message: String,
  reply: String,
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.models.Conversation || mongoose.model("Conversation", ConversationSchema);