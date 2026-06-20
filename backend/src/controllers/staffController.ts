import { Request, Response } from 'express';
import Property from '../models/Property.js';

export const quickSearch = async (req: Request, res: Response) => {
  try {
    const { 
      query,
      minPrice,
      maxPrice,
      bedrooms,
      propertyType,
      location 
    } = req.query;

    const searchQuery: any = { availability: 'available' };

    if (query) {
      searchQuery.$or = [
        { title: { $regex: query as string, $options: 'i' } },
        { description: { $regex: query as string, $options: 'i' } },
        { location: { $regex: query as string, $options: 'i' } },
      ];
    }

    if (location) {
      searchQuery.location = { $regex: location as string, $options: 'i' };
    }

    if (minPrice && maxPrice) {
      searchQuery.price = { $gte: Number(minPrice), $lte: Number(maxPrice) };
    } else if (minPrice) {
      searchQuery.price = { $gte: Number(minPrice) };
    } else if (maxPrice) {
      searchQuery.price = { $lte: Number(maxPrice) };
    }

    if (bedrooms) {
      searchQuery.bedrooms = Number(bedrooms);
    }

    if (propertyType) {
      searchQuery.propertyType = propertyType;
    }

    const properties = await Property.find(searchQuery)
      .sort({ createdAt: -1 })
      .limit(50);

    res.json(properties);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getStaffProperties = async (req: Request, res: Response) => {
  try {
    const properties = await Property.find({ availability: 'available' })
      .sort({ createdAt: -1 })
      .limit(100);
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};