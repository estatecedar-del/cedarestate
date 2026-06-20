import { Request, Response } from 'express';
import Property from '../models/Property.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const createProperty = async (req: Request, res: Response) => {
  try {
    const propertyData = req.body;
    
    if (typeof propertyData.features === 'string') {
      propertyData.features = JSON.parse(propertyData.features);
    }

    const property = await Property.create(propertyData);
    res.status(201).json(property);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getProperties = async (req: Request, res: Response) => {
  try {
    const { 
      page = 1, 
      limit = 12, 
      search,
      location,
      minPrice,
      maxPrice,
      bedrooms,
      bathrooms,
      propertyType,
      availability 
    } = req.query;

    const query: any = {};

    if (search) {
      query.$text = { $search: search as string };
    }
    if (location) {
      query.location = { $regex: location as string, $options: 'i' };
    }
    if (minPrice && maxPrice) {
      query.price = { $gte: Number(minPrice), $lte: Number(maxPrice) };
    } else if (minPrice) {
      query.price = { $gte: Number(minPrice) };
    } else if (maxPrice) {
      query.price = { $lte: Number(maxPrice) };
    }
    if (bedrooms) {
      query.bedrooms = Number(bedrooms);
    }
    if (bathrooms) {
      query.bathrooms = Number(bathrooms);
    }
    if (propertyType) {
      query.propertyType = propertyType;
    }
    if (availability) {
      query.availability = availability;
    }

    const skip = (Number(page) - 1) * Number(limit);
    const properties = await Property.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Property.countDocuments(query);

    res.json({
      properties,
      currentPage: Number(page),
      totalPages: Math.ceil(total / Number(limit)),
      total,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getPropertyById = async (req: Request, res: Response) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    res.json(property);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateProperty = async (req: Request, res: Response) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    const updatedProperty = await Property.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json(updatedProperty);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteProperty = async (req: Request, res: Response) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Delete local images
    for (const imageUrl of property.images) {
      const filename = imageUrl.split('/uploads/')[1];
      if (filename) {
        const filepath = path.join(__dirname, '../../uploads', filename);
        if (fs.existsSync(filepath)) {
          fs.unlinkSync(filepath);
        }
      }
    }

    await property.deleteOne();
    res.json({ message: 'Property deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const uploadImages = async (req: Request, res: Response) => {
  try {
    const files = req.files as Express.Multer.File[];
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const imageUrls = files.map(file => `${baseUrl}/uploads/${file.filename}`);
    res.json({ images: imageUrls });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};