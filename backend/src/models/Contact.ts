import mongoose, { Document, Schema } from 'mongoose';

export interface IContact extends Document {
  name: string;
  email: string;
  phone?: string;
  message: string;
  type: 'contact' | 'career';
  jobTitle?: string;
  experience?: string;
  read: boolean;
  createdAt: Date;
}

const ContactSchema = new Schema<IContact>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  message: { type: String, required: true },
  type: { type: String, enum: ['contact', 'career'], required: true },
  jobTitle: { type: String },
  experience: { type: String },
  read: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model<IContact>('Contact', ContactSchema);