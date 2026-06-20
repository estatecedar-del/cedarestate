import express from 'express';
import { quickSearch, getStaffProperties } from '../controllers/staffController.js';
import { protect, staffOnly } from '../middleware/auth.js';

const router = express.Router();

router.get('/staff/search', protect, staffOnly, quickSearch);
router.get('/staff/properties', protect, staffOnly, getStaffProperties);

export default router;