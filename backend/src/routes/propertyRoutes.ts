import express from 'express';
import {
  createProperty,
  getProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
  uploadImages,
} from '../controllers/propertyController.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { upload } from '../middleware/uploadLocal.js';

const router = express.Router();

router.get('/properties', getProperties);
router.get('/properties/:id', getPropertyById);

router.post('/properties', protect, adminOnly, createProperty);
router.put('/properties/:id', protect, adminOnly, updateProperty);
router.delete('/properties/:id', protect, adminOnly, deleteProperty);
router.post('/upload', protect, adminOnly, upload.array('images', 10), uploadImages);

export default router;