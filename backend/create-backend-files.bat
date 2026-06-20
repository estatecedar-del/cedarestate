@echo off
echo Creating ALL backend source files...

echo Creating src/config/database.ts...
(
echo import mongoose from 'mongoose';
echo.
echo export const connectDB = async () => {
echo   try {
echo     const conn = await mongoose.connect(process.env.MONGODB_URI^!);
echo     console.log(`MongoDB Connected: ${conn.connection.host}`);
echo   } catch (error) {
echo     console.error(`Error: ${error}`);
echo     process.exit(1);
echo   }
echo };
) > src\config\database.ts

echo Creating src/config/cloudinary.ts...
(
echo import { v2 as cloudinary } from 'cloudinary';
echo.
echo cloudinary.config({
echo   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
echo   api_key: process.env.CLOUDINARY_API_KEY,
echo   api_secret: process.env.CLOUDINARY_API_SECRET,
echo });
echo.
echo export default cloudinary;
) > src\config\cloudinary.ts

echo Creating src/models/User.ts...
(
echo import mongoose, { Document, Schema } from 'mongoose';
echo import bcrypt from 'bcryptjs';
echo.
echo export interface IUser extends Document {
echo   email: string;
echo   password: string;
echo   role: 'admin' ^| 'staff';
echo   name: string;
echo   comparePassword(candidatePassword: string): Promise^<boolean^>;
echo }
echo.
echo const UserSchema = new Schema^<IUser^>({
echo   email: { type: String, required: true, unique: true },
echo   password: { type: String, required: true },
echo   role: { type: String, enum: ['admin', 'staff'], required: true },
echo   name: { type: String, required: true },
echo }, { timestamps: true });
echo.
echo UserSchema.pre('save', async function(next) {
echo   if (!this.isModified('password')) return next();
echo   const salt = await bcrypt.genSalt(10);
echo   this.password = await bcrypt.hash(this.password, salt);
echo   next();
echo });
echo.
echo UserSchema.methods.comparePassword = async function(candidatePassword: string): Promise^<boolean^> {
echo   return bcrypt.compare(candidatePassword, this.password);
echo };
echo.
echo export default mongoose.model^<IUser^>('User', UserSchema);
) > src\models\User.ts

echo Creating src/models/Property.ts...
(
echo import mongoose, { Document, Schema } from 'mongoose';
echo.
echo export interface IProperty extends Document {
echo   title: string;
echo   description: string;
echo   price: number;
echo   location: string;
echo   bedrooms: number;
echo   bathrooms: number;
echo   size: number;
echo   propertyType: 'apartment' ^| 'house' ^| 'villa' ^| 'land' ^| 'commercial';
echo   features: string[];
echo   images: string[];
echo   video?: string;
echo   availability: 'available' ^| 'sold' ^| 'pending';
echo   createdAt: Date;
echo   updatedAt: Date;
echo }
echo.
echo const PropertySchema = new Schema^<IProperty^>({
echo   title: { type: String, required: true },
echo   description: { type: String, required: true },
echo   price: { type: Number, required: true },
echo   location: { type: String, required: true },
echo   bedrooms: { type: Number, required: true },
echo   bathrooms: { type: Number, required: true },
echo   size: { type: Number, required: true },
echo   propertyType: {
echo     type: String,
echo     enum: ['apartment', 'house', 'villa', 'land', 'commercial'],
echo     required: true
echo   },
echo   features: { type: [String], default: [] },
echo   images: { type: [String], required: true },
echo   video: { type: String },
echo   availability: {
echo     type: String,
echo     enum: ['available', 'sold', 'pending'],
echo     default: 'available'
echo   },
echo }, { timestamps: true });
echo.
echo PropertySchema.index({
echo   title: 'text',
echo   description: 'text',
echo   location: 'text'
echo });
echo.
echo export default mongoose.model^<IProperty^>('Property', PropertySchema);
) > src\models\Property.ts

echo Creating src/models/Staff.ts...
(
echo import mongoose, { Document, Schema } from 'mongoose';
echo.
echo export interface IStaff extends Document {
echo   user: mongoose.Types.ObjectId;
echo   phone: string;
echo   department: string;
echo   active: boolean;
echo }
echo.
echo const StaffSchema = new Schema^<IStaff^>({
echo   user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
echo   phone: { type: String, required: true },
echo   department: { type: String, required: true },
echo   active: { type: Boolean, default: true },
echo }, { timestamps: true });
echo.
echo export default mongoose.model^<IStaff^>('Staff', StaffSchema);
) > src\models\Staff.ts

echo Creating src/middleware/auth.ts...
(
echo import { Request, Response, NextFunction } from 'express';
echo import jwt from 'jsonwebtoken';
echo import User from '../models/User';
echo.
echo export interface AuthRequest extends Request {
echo   user?: any;
echo }
echo.
echo export const protect = async (req: AuthRequest, res: Response, next: NextFunction) => {
echo   let token;
echo.
echo   if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
echo     token = req.headers.authorization.split(' ')[1];
echo   }
echo.
echo   if (!token) {
echo     return res.status(401).json({ message: 'Not authorized, no token' });
echo   }
echo.
echo   try {
echo     const decoded = jwt.verify(token, process.env.JWT_SECRET^!) as any;
echo     req.user = await User.findById(decoded.id).select('-password');
echo     next();
echo   } catch (error) {
echo     res.status(401).json({ message: 'Not authorized, token failed' });
echo   }
echo };
echo.
echo export const adminOnly = (req: AuthRequest, res: Response, next: NextFunction) => {
echo   if (req.user && req.user.role === 'admin') {
echo     next();
echo   } else {
echo     res.status(403).json({ message: 'Admin access required' });
echo   }
echo };
echo.
echo export const staffOnly = (req: AuthRequest, res: Response, next: NextFunction) => {
echo   if (req.user && (req.user.role === 'admin' ^|^| req.user.role === 'staff')) {
echo     next();
echo   } else {
echo     res.status(403).json({ message: 'Staff access required' });
echo   }
echo };
) > src\middleware\auth.ts

echo Creating src/middleware/upload.ts...
(
echo import multer from 'multer';
echo import { CloudinaryStorage } from 'multer-storage-cloudinary';
echo import cloudinary from '../config/cloudinary';
echo.
echo const storage = new CloudinaryStorage({
echo   cloudinary: cloudinary,
echo   params: {
echo     folder: 'real-estate',
echo     allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
echo     transformation: [{ width: 800, height: 600, crop: 'limit' }]
echo   } as any,
echo });
echo.
echo export const upload = multer({
echo   storage,
echo   limits: { fileSize: 5 * 1024 * 1024 }
echo });
) > src\middleware\upload.ts

echo Creating src/controllers/authController.ts...
(
echo import { Request, Response } from 'express';
echo import jwt from 'jsonwebtoken';
echo import User from '../models/User';
echo import Staff from '../models/Staff';
echo.
echo const generateToken = (id: string) => {
echo   return jwt.sign({ id }, process.env.JWT_SECRET^!, { expiresIn: '30d' });
echo };
echo.
echo export const login = async (req: Request, res: Response) => {
echo   try {
echo     const { email, password } = req.body;
echo.
echo     const user = await User.findOne({ email });
echo     if (!user) {
echo       return res.status(401).json({ message: 'Invalid credentials' });
echo     }
echo.
echo     const isMatch = await user.comparePassword(password);
echo     if (!isMatch) {
echo       return res.status(401).json({ message: 'Invalid credentials' });
echo     }
echo.
echo     const token = generateToken(user._id as string);
echo     res.json({
echo       token,
echo       user: {
echo         id: user._id,
echo         email: user.email,
echo         name: user.name,
echo         role: user.role,
echo       },
echo     });
echo   } catch (error) {
echo     res.status(500).json({ message: 'Server error' });
echo   }
echo };
echo.
echo export const createStaff = async (req: Request, res: Response) => {
echo   try {
echo     const { email, password, name, phone, department } = req.body;
echo.
echo     const userExists = await User.findOne({ email });
echo     if (userExists) {
echo       return res.status(400).json({ message: 'User already exists' });
echo     }
echo.
echo     const user = await User.create({
echo       email,
echo       password,
echo       name,
echo       role: 'staff',
echo     });
echo.
echo     await Staff.create({
echo       user: user._id,
echo       phone,
echo       department,
echo     });
echo.
echo     res.status(201).json({
echo       message: 'Staff created successfully',
echo       user: {
echo         id: user._id,
echo         email: user.email,
echo         name: user.name,
echo         role: user.role,
echo       },
echo     });
echo   } catch (error) {
echo     res.status(500).json({ message: 'Server error' });
echo   }
echo };
) > src\controllers\authController.ts

echo Creating src/controllers/propertyController.ts...
(
echo import { Request, Response } from 'express';
echo import Property from '../models/Property';
echo import cloudinary from '../config/cloudinary';
echo.
echo export const createProperty = async (req: Request, res: Response) => {
echo   try {
echo     const propertyData = req.body;
echo.
echo     if (typeof propertyData.features === 'string') {
echo       propertyData.features = JSON.parse(propertyData.features);
echo     }
echo.
echo     const property = await Property.create(propertyData);
echo     res.status(201).json(property);
echo   } catch (error) {
echo     console.error(error);
echo     res.status(500).json({ message: 'Server error' });
echo   }
echo };
echo.
echo export const getProperties = async (req: Request, res: Response) => {
echo   try {
echo     const {
echo       page = 1,
echo       limit = 12,
echo       search,
echo       location,
echo       minPrice,
echo       maxPrice,
echo       bedrooms,
echo       bathrooms,
echo       propertyType,
echo       availability
echo     } = req.query;
echo.
echo     const query: any = {};
echo.
echo     if (search) {
echo       query.$text = { $search: search as string };
echo     }
echo     if (location) {
echo       query.location = { $regex: location as string, $options: 'i' };
echo     }
echo     if (minPrice && maxPrice) {
echo       query.price = { $gte: Number(minPrice), $lte: Number(maxPrice) };
echo     } else if (minPrice) {
echo       query.price = { $gte: Number(minPrice) };
echo     } else if (maxPrice) {
echo       query.price = { $lte: Number(maxPrice) };
echo     }
echo     if (bedrooms) {
echo       query.bedrooms = Number(bedrooms);
echo     }
echo     if (bathrooms) {
echo       query.bathrooms = Number(bathrooms);
echo     }
echo     if (propertyType) {
echo       query.propertyType = propertyType;
echo     }
echo     if (availability) {
echo       query.availability = availability;
echo     }
echo.
echo     const skip = (Number(page) - 1) * Number(limit);
echo     const properties = await Property.find(query)
echo       .sort({ createdAt: -1 })
echo       .skip(skip)
echo       .limit(Number(limit));
echo.
echo     const total = await Property.countDocuments(query);
echo.
echo     res.json({
echo       properties,
echo       currentPage: Number(page),
echo       totalPages: Math.ceil(total / Number(limit)),
echo       total,
echo     });
echo   } catch (error) {
echo     console.error(error);
echo     res.status(500).json({ message: 'Server error' });
echo   }
echo };
echo.
echo export const getPropertyById = async (req: Request, res: Response) => {
echo   try {
echo     const property = await Property.findById(req.params.id);
echo     if (!property) {
echo       return res.status(404).json({ message: 'Property not found' });
echo     }
echo     res.json(property);
echo   } catch (error) {
echo     res.status(500).json({ message: 'Server error' });
echo   }
echo };
echo.
echo export const updateProperty = async (req: Request, res: Response) => {
echo   try {
echo     const property = await Property.findById(req.params.id);
echo     if (!property) {
echo       return res.status(404).json({ message: 'Property not found' });
echo     }
echo.
echo     const updatedProperty = await Property.findByIdAndUpdate(
echo       req.params.id,
echo       req.body,
echo       { new: true, runValidators: true }
echo     );
echo.
echo     res.json(updatedProperty);
echo   } catch (error) {
echo     res.status(500).json({ message: 'Server error' });
echo   }
echo };
echo.
echo export const deleteProperty = async (req: Request, res: Response) => {
echo   try {
echo     const property = await Property.findById(req.params.id);
echo     if (!property) {
echo       return res.status(404).json({ message: 'Property not found' });
echo     }
echo.
echo     for (const imageUrl of property.images) {
echo       const publicId = imageUrl.split('/').pop()?.split('.')[0];
echo       if (publicId) {
echo         await cloudinary.uploader.destroy(`real-estate/${publicId}`);
echo       }
echo     }
echo.
echo     await property.deleteOne();
echo     res.json({ message: 'Property deleted successfully' });
echo   } catch (error) {
echo     res.status(500).json({ message: 'Server error' });
echo   }
echo };
echo.
echo export const uploadImages = async (req: Request, res: Response) => {
echo   try {
echo     const files = req.files as Express.Multer.File[];
echo     const imageUrls = files.map(file => file.path);
echo     res.json({ images: imageUrls });
echo   } catch (error) {
echo     res.status(500).json({ message: 'Server error' });
echo   }
echo };
) > src\controllers\propertyController.ts

echo Creating src/controllers/staffController.ts...
(
echo import { Request, Response } from 'express';
echo import Property from '../models/Property';
echo.
echo export const quickSearch = async (req: Request, res: Response) => {
echo   try {
echo     const {
echo       query,
echo       minPrice,
echo       maxPrice,
echo       bedrooms,
echo       propertyType,
echo       location
echo     } = req.query;
echo.
echo     const searchQuery: any = { availability: 'available' };
echo.
echo     if (query) {
echo       searchQuery.$or = [
echo         { title: { $regex: query as string, $options: 'i' } },
echo         { description: { $regex: query as string, $options: 'i' } },
echo         { location: { $regex: query as string, $options: 'i' } },
echo       ];
echo     }
echo.
echo     if (location) {
echo       searchQuery.location = { $regex: location as string, $options: 'i' };
echo     }
echo.
echo     if (minPrice && maxPrice) {
echo       searchQuery.price = { $gte: Number(minPrice), $lte: Number(maxPrice) };
echo     } else if (minPrice) {
echo       searchQuery.price = { $gte: Number(minPrice) };
echo     } else if (maxPrice) {
echo       searchQuery.price = { $lte: Number(maxPrice) };
echo     }
echo.
echo     if (bedrooms) {
echo       searchQuery.bedrooms = Number(bedrooms);
echo     }
echo.
echo     if (propertyType) {
echo       searchQuery.propertyType = propertyType;
echo     }
echo.
echo     const properties = await Property.find(searchQuery)
echo       .sort({ createdAt: -1 })
echo       .limit(50);
echo.
echo     res.json(properties);
echo   } catch (error) {
echo     console.error(error);
echo     res.status(500).json({ message: 'Server error' });
echo   }
echo };
echo.
echo export const getStaffProperties = async (req: Request, res: Response) => {
echo   try {
echo     const properties = await Property.find({ availability: 'available' })
echo       .sort({ createdAt: -1 })
echo       .limit(100);
echo     res.json(properties);
echo   } catch (error) {
echo     res.status(500).json({ message: 'Server error' });
echo   }
echo };
) > src\controllers\staffController.ts

echo Creating src/routes/authRoutes.ts...
(
echo import express from 'express';
echo import { login, createStaff } from '../controllers/authController';
echo import { protect, adminOnly } from '../middleware/auth';
echo.
echo const router = express.Router();
echo.
echo router.post('/login', login);
echo router.post('/staff', protect, adminOnly, createStaff);
echo.
echo export default router;
) > src\routes\authRoutes.ts

echo Creating src/routes/propertyRoutes.ts...
(
echo import express from 'express';
echo import {
echo   createProperty,
echo   getProperties,
echo   getPropertyById,
echo   updateProperty,
echo   deleteProperty,
echo   uploadImages,
echo } from '../controllers/propertyController';
echo import { protect, adminOnly } from '../middleware/auth';
echo import { upload } from '../middleware/upload';
echo.
echo const router = express.Router();
echo.
echo router.get('/properties', getProperties);
echo router.get('/properties/:id', getPropertyById);
echo.
echo router.post('/properties', protect, adminOnly, createProperty);
echo router.put('/properties/:id', protect, adminOnly, updateProperty);
echo router.delete('/properties/:id', protect, adminOnly, deleteProperty);
echo router.post('/upload', protect, adminOnly, upload.array('images', 10), uploadImages);
echo.
echo export default router;
) > src\routes\propertyRoutes.ts

echo Creating src/routes/staffRoutes.ts...
(
echo import express from 'express';
echo import { quickSearch, getStaffProperties } from '../controllers/staffController';
echo import { protect, staffOnly } from '../middleware/auth';
echo.
echo const router = express.Router();
echo.
echo router.get('/staff/search', protect, staffOnly, quickSearch);
echo router.get('/staff/properties', protect, staffOnly, getStaffProperties);
echo.
echo export default router;
) > src\routes\staffRoutes.ts

echo Creating src/server.ts...
(
echo import express from 'express';
echo import cors from 'cors';
echo import dotenv from 'dotenv';
echo import { connectDB } from './config/database';
echo import authRoutes from './routes/authRoutes';
echo import propertyRoutes from './routes/propertyRoutes';
echo import staffRoutes from './routes/staffRoutes';
echo.
echo dotenv.config();
echo connectDB();
echo.
echo const app = express();
echo const PORT = process.env.PORT ^|^| 5000;
echo.
echo app.use(cors());
echo app.use(express.json());
echo app.use(express.urlencoded({ extended: true }));
echo.
echo app.use('/api/auth', authRoutes);
echo app.use('/api', propertyRoutes);
echo app.use('/api', staffRoutes);
echo.
echo app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
echo   console.error(err.stack);
echo   res.status(500).json({ message: 'Something went wrong!' });
echo });
echo.
echo app.listen(PORT, () => {
echo   console.log(`Server running on port ${PORT}`);
echo });
) > src\server.ts

echo.
echo ✅ ALL 14 backend files created successfully!
echo.
echo Files created:
echo - src/config/database.ts
echo - src/config/cloudinary.ts
echo - src/models/User.ts
echo - src/models/Property.ts
echo - src/models/Staff.ts
echo - src/middleware/auth.ts
echo - src/middleware/upload.ts
echo - src/controllers/authController.ts
echo - src/controllers/propertyController.ts
echo - src/controllers/staffController.ts
echo - src/routes/authRoutes.ts
echo - src/routes/propertyRoutes.ts
echo - src/routes/staffRoutes.ts
echo - src/server.ts
echo.
pause