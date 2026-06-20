import express from 'express';
import { login, createStaff, getStaffMembers, deleteStaff } from '../controllers/authController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', login);
router.post('/staff', protect, adminOnly, createStaff);
router.get('/staff', protect, adminOnly, getStaffMembers);
router.delete('/staff/:id', protect, adminOnly, deleteStaff);

export default router;