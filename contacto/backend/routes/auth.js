import express from 'express';
import { register, login, getMe, updateProfile, changePassword, deleteAccount } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { validateRegister, validateLogin, handleValidationErrors } from '../utils/validators.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.post('/register', validateRegister, handleValidationErrors, register);
router.post('/login',    validateLogin,    handleValidationErrors, login);
router.get('/me', protect, getMe);
router.put('/profile',         protect, upload.single('avatar'), updateProfile);
router.put('/change-password', protect, changePassword);
router.delete('/account',      protect, deleteAccount);

export default router;