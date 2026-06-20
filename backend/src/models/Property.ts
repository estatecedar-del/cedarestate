import mongoose, { Document, Schema } from 'mongoose';

export interface IProperty extends Document {
  title: string;
  description: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  size: number;
  propertyType: 'apartment' | 'house' | 'villa' | 'land' | 'commercial';
  features: string[];
  images: string[];
  video?: string;
  availability: 'available' | 'sold' | 'pending';
  // NEW FIELDS
  yearBuilt: number;
  parkingSpaces: number;
  dateListed: Date;
  createdAt: Date;
  updatedAt: Date;
}

const PropertySchema = new Schema<IProperty>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  location: { type: String, required: true },
  bedrooms: { type: Number, required: true },
  bathrooms: { type: Number, required: true },
  size: { type: Number, required: true },
  propertyType: { 
    type: String, 
    enum: ['apartment', 'house', 'villa', 'land', 'commercial'],
    required: true 
  },
  features: { type: [String], default: [] },
  images: { type: [String], default: [] },
  video: { type: String },
  availability: { 
    type: String, 
    enum: ['available', 'sold', 'pending'],
    default: 'available' 
  },
  // NEW FIELDS
  yearBuilt: { type: Number, default: new Date().getFullYear() },
  parkingSpaces: { type: Number, default: 0 },
  dateListed: { type: Date, default: Date.now },
}, { timestamps: true });

PropertySchema.index({ 
  title: 'text', 
  description: 'text', 
  location: 'text' 
});

export default mongoose.model<IProperty>('Property', PropertySchema);