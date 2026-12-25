import express from 'express';
import { registerUser, loginUser } from '../controller/userController.js';
import { authenticateToken } from '../helpers/user.js';

const router = express.Router();

router.post('/register', registerUser, authenticateToken);
router.post('/login', loginUser, authenticateToken);

export default router;