import express from 'express';
import {
  submitContact,
  submitCareer,
  getMessages,
  getUnreadCount,
  markAsRead,
  deleteMessage,
} from '../controllers/contactController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.post('/contact', submitContact);
router.post('/careers', submitCareer);

router.get('/messages', protect, adminOnly, getMessages);
router.get('/messages/unread', protect, adminOnly, getUnreadCount);
router.put('/messages/:id/read', protect, adminOnly, markAsRead);
router.delete('/messages/:id', protect, adminOnly, deleteMessage);

export default router;