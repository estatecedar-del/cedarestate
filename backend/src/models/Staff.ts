import mongoose, { Document, Schema } from 'mongoose';

export interface IStaff extends Document {
  user: mongoose.Types.ObjectId;
  phone: string;
  department: string;
  active: boolean;
}

const StaffSchema = new Schema<IStaff>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  phone: { type: String, required: true },
  department: { type: String, required: true },
  active: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model<IStaff>('Staff', StaffSchema);