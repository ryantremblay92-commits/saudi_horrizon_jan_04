import mongoose, { Document, Schema } from 'mongoose';

export interface IConversation extends Document {
  participants: mongoose.Types.ObjectId[];
  lastMessage: mongoose.Types.ObjectId;
  updatedAt: Date;
}

const conversationSchema = new Schema<IConversation>({
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  lastMessage: { type: mongoose.Schema.Types.ObjectId, ref: 'ChatMessage' },
  updatedAt: { type: Date, default: Date.now }
}, {
  versionKey: false,
});

const Conversation = mongoose.model<IConversation>('Conversation', conversationSchema);

export default Conversation;