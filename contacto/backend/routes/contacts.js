import express from 'express';
import {
  getContacts, getContact, createContact, updateContact,
  deleteContact, toggleFavorite, getStats, bulkDelete
} from '../controllers/contactController.js';
import { protect } from '../middleware/auth.js';
import { validateContact, handleValidationErrors } from '../utils/validators.js';
import upload from '../middleware/upload.js';

const router = express.Router();
router.use(protect);

router.get('/stats', getStats);
router.delete('/bulk', bulkDelete);

router.route('/')
  .get(getContacts)
  .post(upload.single('avatar'), validateContact, handleValidationErrors, createContact);

router.route('/:id')
  .get(getContact)
  .put(upload.single('avatar'), validateContact, handleValidationErrors, updateContact)
  .delete(deleteContact);

router.patch('/:id/favorite', toggleFavorite);

export default router;