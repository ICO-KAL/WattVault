import express from 'express';
import {
    registerAdmin,
    loginAdmin,
    getAdmins,
    getAdmin,
    updateAdminById,
    deleteAdminById
} from '../controller/adminController.js';
import { authenticateToken, authorizeAdmin } from '../helpers/user.js';

const router = express.Router();

router.post('/register', registerAdmin);
router.post('/login', loginAdmin);

router.use(authenticateToken, authorizeAdmin);
router.get('/', getAdmins);
router.get('/:id', getAdmin);
router.put('/:id', updateAdminById);
router.delete('/:id', deleteAdminById);

export default router;
